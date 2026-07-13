<?php
/**
 * Plugin Name: Magu Shop Headless Config
 * Description: CORS, webhook revalidation in headless mode za Next.js frontend.
 * Version: 1.0.0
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

// Preusmeritev javnega WP frontenda (opcijsko – aktivirajte po zagonu Next.js)
// add_action('template_redirect', function () {
//     if (is_admin() || wp_doing_ajax() || defined('REST_REQUEST')) {
//         return;
//     }
//     wp_redirect(MAGU_HEADLESS_FRONTEND_URL, 302);
//     exit;
// });
