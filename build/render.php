<?php
defined( 'ABSPATH' ) || exit;

$post_type    = sanitize_key( $attributes['postType'] ?? 'post' );
$posts_count  = absint( $attributes['postsCount'] ?? 4 );
$heading      = $attributes['heading'] ?? '';
$subheading   = $attributes['subheading'] ?? '';
$button_text  = esc_html( $attributes['buttonText'] ?? 'View All' );
$button_url   = esc_url( $attributes['buttonUrl'] ?? '' );

$heading_color    = $attributes['headingColor'] ?? '';
$heading_size     = absint( $attributes['headingSize'] ?? 32 );
$heading_align    = sanitize_key( $attributes['headingAlign'] ?? 'left' );
$subheading_color = $attributes['subheadingColor'] ?? '';
$subheading_size  = absint( $attributes['subheadingSize'] ?? 18 );
$subheading_align = sanitize_key( $attributes['subheadingAlign'] ?? 'left' );
$bg_color         = $attributes['backgroundColor'] ?? '';
$block_pt         = absint( $attributes['paddingTop'] ?? 40 );
$block_pb         = absint( $attributes['paddingBottom'] ?? 40 );
$block_pl         = absint( $attributes['paddingLeft'] ?? 20 );
$block_pr         = absint( $attributes['paddingRight'] ?? 20 );
$block_mt         = intval( $attributes['marginTop'] ?? 0 );
$block_mb         = intval( $attributes['marginBottom'] ?? 0 );

$card_title_color   = $attributes['cardTitleColor'] ?? '';
$card_title_size    = absint( $attributes['cardTitleSize'] ?? 16 );
$card_excerpt_color = $attributes['cardExcerptColor'] ?? '';
$card_excerpt_size  = absint( $attributes['cardExcerptSize'] ?? 14 );
$card_excerpt_lh    = floatval( $attributes['cardExcerptLineHeight'] ?? 1.6 );
$card_date_color    = $attributes['cardDateColor'] ?? '';
$card_date_size     = absint( $attributes['cardDateSize'] ?? 13 );
$card_border_radius = absint( $attributes['cardBorderRadius'] ?? 8 );
$card_bg_color      = $attributes['cardBackgroundColor'] ?? '';
$button_style        = sanitize_key( $attributes['buttonStyle'] ?? 'pill' );
$button_bg_color     = $attributes['buttonBgColor'] ?? '';
$button_border       = ! empty( $attributes['buttonBorder'] );
$button_border_color = $attributes['buttonBorderColor'] ?? '';

$query = new WP_Query( [
	'post_type'      => $post_type,
	'posts_per_page' => $posts_count,
	'post_status'    => 'publish',
] );

if ( ! $query->have_posts() ) {
	echo '<p>' . esc_html__( 'No posts found.', 'posts-carousel' ) . '</p>';
	return;
}

$uid = 'pc-' . wp_unique_id();

$css_vars = '';
if ( $button_bg_color )     { $css_vars .= '--pc-btn-bg:'       . esc_attr( $button_bg_color )     . ';'; }
if ( $button_border_color ) { $css_vars .= '--pc-border-color:' . esc_attr( $button_border_color ) . ';'; }

$block_style = sprintf(
	'background-color:%s;padding:%dpx %dpx %dpx %dpx;margin:%dpx 0 %dpx 0;%s',
	esc_attr( $bg_color ?: 'transparent' ),
	$block_pt, $block_pr, $block_pb, $block_pl,
	$block_mt, $block_mb,
	$css_vars
);

// get_block_wrapper_attributes() merges WordPress-generated attributes
// (including alignwide / alignfull classes from supports.align) with our extras.
$wrapper_attrs = get_block_wrapper_attributes( [
	'id'    => $uid,
	'class' => 'posts-carousel-block pc-btn-style-' . esc_attr( $button_style ),
	'style' => $block_style,
] );
?>
<div <?php echo $wrapper_attrs; ?>>

	<?php if ( $heading || $subheading ) : ?>
	<div class="pc-header">
		<?php if ( $heading ) : ?>
		<h2 class="pc-heading" style="font-size:<?php echo esc_attr( $heading_size ); ?>px;color:<?php echo esc_attr( $heading_color ?: 'inherit' ); ?>;text-align:<?php echo esc_attr( $heading_align ); ?>;">
			<?php echo wp_kses_post( $heading ); ?>
		</h2>
		<?php endif; ?>
		<?php if ( $subheading ) : ?>
		<p class="pc-subheading" style="font-size:<?php echo esc_attr( $subheading_size ); ?>px;color:<?php echo esc_attr( $subheading_color ?: 'inherit' ); ?>;text-align:<?php echo esc_attr( $subheading_align ); ?>;">
			<?php echo wp_kses_post( $subheading ); ?>
		</p>
		<?php endif; ?>
	</div>
	<?php endif; ?>

	<div class="pc-track-wrapper">
		<div class="pc-track">
			<?php while ( $query->have_posts() ) : $query->the_post();
				$thumb      = get_the_post_thumbnail_url( null, 'medium' );
				$card_style = sprintf(
					'border-radius:%dpx;background-color:%s;',
					$card_border_radius,
					esc_attr( $card_bg_color ?: '#fff' )
				);
			?>
			<div class="pc-card" style="<?php echo esc_attr( $card_style ); ?>">
				<a href="<?php the_permalink(); ?>" class="pc-card-image-link">
					<?php if ( $thumb ) : ?>
					<img src="<?php echo esc_url( $thumb ); ?>" alt="<?php the_title_attribute(); ?>" class="pc-card-image" loading="lazy">
					<?php else : ?>
					<div class="pc-card-image-placeholder" aria-hidden="true"></div>
					<?php endif; ?>
				</a>
				<div class="pc-card-body">
					<span class="pc-card-date" style="font-size:<?php echo esc_attr( $card_date_size ); ?>px;color:<?php echo esc_attr( $card_date_color ?: '#888' ); ?>;">
						<?php echo esc_html( get_the_date( 'd/m/y' ) ); ?>
					</span>
					<h3 class="pc-card-title" style="font-size:<?php echo esc_attr( $card_title_size ); ?>px;color:<?php echo esc_attr( $card_title_color ?: 'inherit' ); ?>;">
						<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
					</h3>
					<p class="pc-card-excerpt" style="font-size:<?php echo esc_attr( $card_excerpt_size ); ?>px;color:<?php echo esc_attr( $card_excerpt_color ?: 'inherit' ); ?>;line-height:<?php echo esc_attr( $card_excerpt_lh ); ?>;">
						<?php echo wp_kses_post( get_the_excerpt() ); ?>
					</p>
				</div>
			</div>
			<?php endwhile; wp_reset_postdata(); ?>
		</div>
	</div>

	<div class="pc-footer">
		<?php if ( $button_border ) : ?><span class="pc-hex-border"><?php endif; ?>
		<?php if ( $button_url ) : ?>
		<a href="<?php echo esc_url( $button_url ); ?>" class="pc-button"><?php echo esc_html( $button_text ); ?></a>
		<?php else : ?>
		<span class="pc-button"><?php echo esc_html( $button_text ); ?></span>
		<?php endif; ?>
		<?php if ( $button_border ) : ?></span><?php endif; ?>

		<div class="pc-arrows">
			<?php if ( $button_border ) : ?><span class="pc-hex-border"><?php endif; ?>
			<button class="pc-arrow pc-arrow-prev" aria-label="<?php esc_attr_e( 'Previous', 'posts-carousel' ); ?>">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
			</button>
			<?php if ( $button_border ) : ?></span><?php endif; ?>

			<?php if ( $button_border ) : ?><span class="pc-hex-border"><?php endif; ?>
			<button class="pc-arrow pc-arrow-next" aria-label="<?php esc_attr_e( 'Next', 'posts-carousel' ); ?>">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
			</button>
			<?php if ( $button_border ) : ?></span><?php endif; ?>
		</div>
	</div>
</div>
<script>
(function () {
	var wrap  = document.getElementById('<?php echo esc_js( $uid ); ?>');
	if (!wrap) return;
	var track = wrap.querySelector('.pc-track');
	var prev  = wrap.querySelector('.pc-arrow-prev');
	var next  = wrap.querySelector('.pc-arrow-next');

	function updateArrows() {
		var maxScroll = track.scrollWidth - track.offsetWidth;
		var atStart   = track.scrollLeft <= 0;
		var atEnd     = track.scrollLeft >= maxScroll - 1;
		prev.classList.toggle('pc-arrow--has-more', !atStart);
		next.classList.toggle('pc-arrow--has-more', !atEnd && maxScroll > 0);
	}

	prev.addEventListener('click', function () { track.scrollBy({ left: -320, behavior: 'smooth' }); });
	next.addEventListener('click', function () { track.scrollBy({ left:  320, behavior: 'smooth' }); });
	track.addEventListener('scroll', updateArrows, { passive: true });
	updateArrows();
})();
</script>
