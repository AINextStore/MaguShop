<?php
/**
 * Plugin Name: Magu Shop Headless Config
 * Description: CORS, webhook revalidation in headless mode za Next.js frontend.
 * Version: 1.1.0
 */

if (!defined('ABSPATH')) {
    exit;
}

define('MAGU_HEADLESS_FRONTEND_URL', 'https://magushop.si');
define('MAGU_REVALIDATE_SECRET', 'your-secret-token');
define('MAGU_REVALIDATE_URL', 'https://magushop.si/api/revalidate');

// CORS za Store API in REST API
add_action('rest_api_init', function () {
    remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
    add_filter('rest_pre_serve_request', function ($value) {
        $origin = MAGU_HEADLESS_FRONTEND_URL;
        header('Access-Control-Allow-Origin: ' . esc_url_raw($origin));
        header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
        header('Access-Control-Allow-Credentials: true');
        header('Access-Control-Allow-Headers: Authorization, Content-Type, Nonce, X-WC-Store-API-Nonce, Cart-Token');
        header('Access-Control-Expose-Headers: Nonce, X-WC-Store-API-Nonce, Cart-Token');
        return $value;
    });
}, 15);

// On-demand revalidation ob posodobitvi izdelka
add_action('woocommerce_update_product', 'magu_trigger_revalidation', 10, 1);
add_action('save_post', 'magu_trigger_revalidation_on_save', 10, 1);

function magu_trigger_revalidation(int $product_id): void
{
    $product = wc_get_product($product_id);
    if (!$product) {
        return;
    }

    $slug = $product->get_slug();
    magu_send_revalidate_request('product:' . $slug, '/product/' . $slug . '/');
}

function magu_trigger_revalidation_on_save(int $post_id): void
{
    if (get_post_type($post_id) !== 'product') {
        return;
    }
    magu_trigger_revalidation($post_id);
}

function magu_send_revalidate_request(string $tag, string $path): void
{
    $url = add_query_arg(
        [
            'secret' => MAGU_REVALIDATE_SECRET,
            'tag' => $tag,
            'path' => $path,
        ],
        MAGU_REVALIDATE_URL
    );

    wp_remote_post($url, ['timeout' => 5, 'blocking' => false]);
}

/**
 * Doplačilo 1,99 € za plačilo po povzetju — Store API / klasični checkout.
 * (Headless Next.js tudi doda fee_lines prek REST API.)
 */
add_action('plugins_loaded', function () {
    if (!class_exists('WooCommerce') || !class_exists('WC_Order_Item_Fee')) {
        return;
    }

    $has_cod_fee = static function ($order): bool {
        foreach ($order->get_fees() as $fee) {
            if (stripos($fee->get_name(), 'povzetj') !== false) {
                return true;
            }
        }
        return false;
    };

    $add_cod_fee = static function ($order) use ($has_cod_fee): void {
        if (!$order instanceof WC_Order) {
            return;
        }
        if ($order->get_payment_method() !== 'cod' || $has_cod_fee($order)) {
            return;
        }

        $amount = 1.99;
        $fee = new WC_Order_Item_Fee();
        $fee->set_name('Doplačilo po povzetju');
        $fee->set_amount($amount);
        $fee->set_total($amount);
        $fee->set_tax_status('none');
        $order->add_item($fee);
        $order->calculate_totals(false);
    };

    add_action(
        'woocommerce_store_api_checkout_update_order_from_request',
        function ($order, $request) use ($add_cod_fee) {
            $payment = is_object($request) && method_exists($request, 'get_param')
                ? (string) $request->get_param('payment_method')
                : (is_array($request) ? (string) ($request['payment_method'] ?? '') : '');
            if ($payment === 'cod' && $order instanceof WC_Order) {
                $order->set_payment_method('cod');
                $add_cod_fee($order);
            }
        },
        10,
        2
    );

    add_action('woocommerce_checkout_create_order', $add_cod_fee, 20, 1);
});

/**
 * WooCommerce preveri ck_/cs_ samo na /wc/. Za magu/v1 ključ preverimo sami.
 * Brez tega Next.js dobi 401, čeprav so isti ključi na trgovini veljavni.
 */
function magu_wc_write_key_authorized(): bool
{
    $user = '';
    $pass = '';

    if (!empty($_SERVER['PHP_AUTH_USER'])) {
        $user = (string) $_SERVER['PHP_AUTH_USER'];
        $pass = (string) ($_SERVER['PHP_AUTH_PW'] ?? '');
    } else {
        $header = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
        if (is_string($header) && stripos($header, 'Basic ') === 0) {
            $decoded = base64_decode(substr($header, 6), true);
            if (is_string($decoded) && str_contains($decoded, ':')) {
                [$user, $pass] = explode(':', $decoded, 2);
            }
        }
    }

    if ($user === '' || strncmp($user, 'ck_', 3) !== 0 || $pass === '' || !function_exists('wc_api_hash')) {
        return current_user_can('manage_woocommerce');
    }

    global $wpdb;
    $row = $wpdb->get_row(
        $wpdb->prepare(
            "SELECT consumer_secret, permissions FROM {$wpdb->prefix}woocommerce_api_keys WHERE consumer_key = %s",
            wc_api_hash($user)
        )
    );

    if (!$row || !is_string($row->consumer_secret) || strlen($row->consumer_secret) !== strlen($pass)) {
        return false;
    }
    if (!hash_equals($row->consumer_secret, $pass)) {
        return false;
    }

    return in_array($row->permissions, ['read_write', 'write'], true);
}

/**
 * Pošlje kodo NOVICE20 na e-pošto. Koda ni v odgovoru za brskalnik.
 * Klic iz Next.js z WooCommerce Basic auth (ck_/cs_).
 */
add_action('rest_api_init', function () {
    register_rest_route('magu/v1', '/newsletter', [
        'methods' => 'POST',
        'permission_callback' => 'magu_wc_write_key_authorized',
        'callback' => function (WP_REST_Request $request) {
            $email = sanitize_email((string) $request->get_param('email'));
            if (!is_email($email)) {
                return new WP_Error('magu_bad_email', 'Neveljaven e-naslov.', ['status' => 400]);
            }

            $subject = sanitize_text_field((string) $request->get_param('subject'));
            $message = (string) $request->get_param('message');
            if ($subject === '') {
                $subject = 'Vaša koda — Magu Shop';
            }
            if ($message === '' || stripos($message, 'NOVICE20') === false) {
                $message = "Hvala za prijavo na novice Magu Shop.\n\nVaša koda: NOVICE20\n\nVpišite jo ob zaključku naročila.\n";
            }

            $sent = wp_mail($email, $subject, $message);
            if (!$sent) {
                return new WP_Error('magu_mail_failed', 'E-pošte ni bilo mogoče poslati.', ['status' => 502]);
            }

            return ['ok' => true];
        },
    ]);

    register_rest_route('magu/v1', '/contact', [
        'methods' => 'POST',
        'permission_callback' => 'magu_wc_write_key_authorized',
        'callback' => function (WP_REST_Request $request) {
            $name = str_replace(["\r", "\n"], '', sanitize_text_field((string) $request->get_param('name')));
            $email = sanitize_email((string) $request->get_param('email'));
            $subject = sanitize_text_field((string) $request->get_param('subject'));
            $message = sanitize_textarea_field((string) $request->get_param('message'));
            $to = sanitize_email((string) $request->get_param('to'));

            if ($name === '' || !is_email($email) || $message === '') {
                return new WP_Error('magu_bad_contact', 'Manjkajo obvezna polja.', ['status' => 400]);
            }
            if (!is_email($to)) {
                $to = 'info@magushop.si';
            }

            $mail_subject = 'Kontakt: ' . ($subject !== '' ? $subject : 'Sporočilo');
            $body = "Ime: {$name}\nE-pošta: {$email}\nZadeva: {$subject}\n\n{$message}";
            $headers = ['Reply-To: ' . $name . ' <' . $email . '>'];

            $sent = wp_mail($to, $mail_subject, $body, $headers);
            if (!$sent) {
                return new WP_Error('magu_mail_failed', 'E-pošte ni bilo mogoče poslati.', ['status' => 502]);
            }

            return ['ok' => true];
        },
    ]);
});

// Preusmeritev javnega WP frontenda (opcijsko – aktivirajte po zagonu Next.js)
// add_action('template_redirect', function () {
//     if (is_admin() || wp_doing_ajax() || defined('REST_REQUEST')) {
//         return;
//     }
//     wp_redirect(MAGU_HEADLESS_FRONTEND_URL, 302);
//     exit;
// });
