<?php
/**
 * Plugin Name: Posts Carousel Block
 * Description: A lightweight Gutenberg block that displays posts in a scrollable horizontal carousel.
 * Version: 1.0.0
 * Author: Marius C.
 * Author URI:  https://www.gogiant.co.uk
 * License: GPL-2.0-or-later
 * Text Domain: posts-carousel
 */

defined( 'ABSPATH' ) || exit;

function posts_carousel_register_block() {
	register_block_type( __DIR__ . '/build' );
}
add_action( 'init', 'posts_carousel_register_block' );

/**
 * REST API endpoint to get available post types.
 */
function posts_carousel_get_post_types() {
	$post_types = get_post_types( [ 'public' => true ], 'objects' );
	$result = [];
	foreach ( $post_types as $slug => $obj ) {
		if ( $slug === 'attachment' ) continue;
		$result[] = [ 'value' => $slug, 'label' => $obj->labels->singular_name ];
	}
	return rest_ensure_response( $result );
}

function posts_carousel_register_rest_routes() {
	register_rest_route( 'posts-carousel/v1', '/post-types', [
		'methods'             => 'GET',
		'callback'            => 'posts_carousel_get_post_types',
		'permission_callback' => '__return_true',
	] );
}
add_action( 'rest_api_init', 'posts_carousel_register_rest_routes' );

