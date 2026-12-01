<?php
/**
 * Template Name: Ador Full-Screen Portal (No Theme Chrome)
 * Description: Mounts and serves the compiled Ador Tutorial & Educational Support React application edge-to-edge.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$ador_plugin_dir = defined( 'ADOR_PLUGIN_DIR' ) ? ADOR_PLUGIN_DIR : dirname( __DIR__ ) . '/';
$ador_plugin_url = defined( 'ADOR_PLUGIN_URL' ) ? ADOR_PLUGIN_URL : plugin_dir_url( dirname( __DIR__ ) . '/adortutorial.php' );
$ador_assets_dir = $ador_plugin_dir . 'assets/';
$ador_assets_url = trailingslashit( set_url_scheme( $ador_plugin_url ) ) . 'assets/';

$ador_initial_view = isset( $GLOBALS['ador_detected_initial_view'] ) && ! empty( $GLOBALS['ador_detected_initial_view'] )
	? sanitize_text_field( (string) $GLOBALS['ador_detected_initial_view'] )
	: 'website';

$ador_wp_config = array(
	'restUrl'            => esc_url_raw( set_url_scheme( rest_url( 'adortutorial/v1/' ) ) ),
	'syncUrl'            => esc_url_raw( set_url_scheme( rest_url( 'adortutorial/v1/sync' ) ) ),
	'nonce'              => wp_create_nonce( 'wp_rest' ),
	'siteUrl'            => esc_url_raw( set_url_scheme( home_url( '/' ) ) ),
	'pluginUrl'          => esc_url_raw( set_url_scheme( $ador_plugin_url ) ),
	'appBaseUrl'         => esc_url_raw( set_url_scheme( $ador_plugin_url ) ),
	'ajaxUrl'            => esc_url_raw( set_url_scheme( admin_url( 'admin-ajax.php' ) ) ),
	'initialView'        => $ador_initial_view,
	'version'            => defined( 'ADORTUTORIAL_WP_VERSION' ) ? ADORTUTORIAL_WP_VERSION : '8.9.2',
	'localization'       => array(
		'missionAndVisionAm' => defined( 'ADOR_MISSION_VISION_AM' ) ? ADOR_MISSION_VISION_AM : 'ተልዕኳችን እና ራዕያችን',
	),
	'telegram'           => array(
		'academyChannel' => defined( 'ADOR_TELEGRAM_ACADEMY_CHANNEL' ) ? ADOR_TELEGRAM_ACADEMY_CHANNEL : 'https://t.me/adortutorialacademy',
		'academyHandle'  => defined( 'ADOR_TELEGRAM_ACADEMY_HANDLE' ) ? ADOR_TELEGRAM_ACADEMY_HANDLE : '@adortutorialacademy',
		'tutorSupport'   => defined( 'ADOR_TELEGRAM_TUTOR_SUPPORT' ) ? ADOR_TELEGRAM_TUTOR_SUPPORT : 'https://t.me/adortutors',
		'tutorHandle'    => defined( 'ADOR_TELEGRAM_TUTOR_HANDLE' ) ? ADOR_TELEGRAM_TUTOR_HANDLE : '@adortutors',
	),
	'jobBoardThemeColor' => '#004AAD',
);

$ador_ver_prefix = defined( 'ADORTUTORIAL_WP_VERSION' ) ? ADORTUTORIAL_WP_VERSION : '8.9.2';
$ador_css_files  = glob( $ador_assets_dir . '*.css' );
$ador_js_files   = glob( $ador_assets_dir . '*.js' );
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
	<meta name="ador-wp-config" content="<?php echo esc_attr( wp_json_encode( $ador_wp_config ) ); ?>" />
	<title><?php echo esc_html( get_bloginfo( 'name' ) ? get_bloginfo( 'name' ) : 'Ador Tutorial & Educational Support Service' ); ?></title>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
	<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&family=Noto+Sans+Ethiopic:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
	<script id="ador-wp-config-Globals" data-no-optimize="1" data-cfasync="false">
		window.ADOR_WP_CONFIG = <?php echo wp_json_encode( $ador_wp_config ); ?>;
		if (typeof window !== 'undefined' && window.location && window.location.origin) {
			window.ADOR_WP_CONFIG.ajaxUrl = window.location.origin + '/wp-admin/admin-ajax.php';
			window.ADOR_WP_CONFIG.restUrl = window.location.origin + '/wp-json/adortutorial/v1/';
			window.ADOR_WP_CONFIG.syncUrl = window.location.origin + '/wp-json/adortutorial/v1/sync';
		}
	</script>
	<?php wp_head(); ?>
	<?php
	if ( is_array( $ador_css_files ) ) {
		foreach ( $ador_css_files as $css_file ) {
			$css_name   = basename( $css_file );
			$css_handle = 'ador-app-css-' . md5( $css_name );
			if ( ! wp_style_is( $css_handle, 'done' ) ) {
				$css_ver = $ador_ver_prefix . '.' . (string) @filemtime( $css_file );
				$css_url = $ador_assets_url . rawurlencode( $css_name ) . '?ver=' . rawurlencode( $css_ver );
				echo '<link rel="stylesheet" id="' . esc_attr( $css_handle ) . '-direct" href="' . esc_url( $css_url ) . '" media="all" data-no-optimize="1" />' . "\n";
			}
		}
	}
	?>
</head>
<body <?php body_class(); ?> style="margin: 0; padding: 0; overflow-x: hidden;">
	<div id="root"></div>
	<?php wp_footer(); ?>
	<?php
	if ( is_array( $ador_js_files ) ) {
		foreach ( $ador_js_files as $js_file ) {
			$js_name   = basename( $js_file );
			$js_handle = 'ador-app-js-' . md5( $js_name );
			if ( ! wp_script_is( $js_handle, 'done' ) ) {
				$js_ver = $ador_ver_prefix . '.' . (string) @filemtime( $js_file );
				$js_url = $ador_assets_url . rawurlencode( $js_name ) . '?ver=' . rawurlencode( $js_ver );
				echo '<script type="module" crossorigin data-no-optimize="1" data-cfasync="false" src="' . esc_url( $js_url ) . '"></script>' . "\n";
			}
		}
	}
	?>
</body>
</html>
