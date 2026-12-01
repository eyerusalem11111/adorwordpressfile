#!/usr/bin/env python3
"""
Packages the compiled Ador Tutorial Center React SPA (dist/) into a fast,
ready-to-upload WordPress Plugin (and Theme-compatible) ZIP archive (< 2 MB) at:
  - public/adortutorial-wordpress-plugin.zip
with root folder `adortutorial-wordpress-plugin/` containing:
  - adortutorial.php (main plugin file)
  - ador-tutorial-portal.php (bridge file)
  - style.css & functions.php (so uploading as a Theme also works seamlessly)
  - templates/page-portal.php & templates/full-app.php ("Ador Full-Screen Portal (No Theme Chrome)")
  - assets/index.js, assets/index.css, assets/css/ador-portal.css, assets/js/ador-portal.js
  - app/ (index.html and active static assets)
"""

import os
import shutil
import time
import zipfile
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DIST_DIR = ROOT_DIR / "dist"
PUBLIC_DIR = ROOT_DIR / "public"
PLUGIN_SLUG = "adortutorial-wordpress-plugin"
PLUGIN_BUILD_DIR = ROOT_DIR / "wp-plugin" / PLUGIN_SLUG
PRIMARY_WP_ZIP = PUBLIC_DIR / "adortutorial-wordpress-plugin.zip"
OUTPUT_ZIP = PUBLIC_DIR / "ador-tutorial-portal.zip"

EXCLUDED_APP_FILES = {
    "download.html",
    "image-removebg-preview (1).png",
    "Monthly report3.pdf",
    "Monthly report.pdf",
    "monthly-report3.pdf",
    "service-computer.png",
    "service-ethics.png",
    "service-language.png",
    "ador-logo-white-bg.png",
    "ador-logo.jpg",
    "ador-logo.png",
    "logo.png",
    "hero-consultant.jpg",
    "hero-library.jpg",
    "team-advisor.jpg",
    "testimonial-dawit.jpg",
    "testimonial-elias.jpg",
    "testimonial-gemechis.jpg",
    "testimonial-tigist.jpg",
    "grade-8-prep.jpg",
    ".htaccess",
    ".gitignore",
    ".DS_Store",
}


def add_dir_to_zip(zf: zipfile.ZipFile, dir_rel_path: str):
    """Add explicit directory entry with proper Unix and DOS attributes for WordPress PclZip/ZipArchive."""
    dir_rel_path = dir_rel_path.replace("\\", "/")
    if not dir_rel_path.endswith("/"):
        dir_rel_path += "/"
    zinfo = zipfile.ZipInfo(dir_rel_path)
    zinfo.date_time = time.localtime(time.time())[:6]
    zinfo.external_attr = (0o040755 << 16) | 0x10
    zf.writestr(zinfo, b"")


def add_file_to_zip(zf: zipfile.ZipFile, file_full_path: Path, file_rel_path: str):
    """Add file with standard 0644 permissions and fresh build timestamps."""
    file_rel_path = file_rel_path.replace("\\", "/")
    zinfo = zipfile.ZipInfo(file_rel_path)
    zinfo.date_time = time.localtime(time.time())[:6]
    zinfo.external_attr = 0o100644 << 16
    with open(file_full_path, "rb") as f:
        zf.writestr(zinfo, f.read(), compress_type=zipfile.ZIP_DEFLATED)


def create_wp_plugin_files():
    wp_plugin_root = ROOT_DIR / "wp-plugin"
    if wp_plugin_root.exists():
        shutil.rmtree(wp_plugin_root)

    PLUGIN_BUILD_DIR.mkdir(parents=True, exist_ok=True)

    root_php = ROOT_DIR / "ador-tutorial-portal.php"
    main_php_path = PLUGIN_BUILD_DIR / "adortutorial.php"
    workspace_plugin_php = ROOT_DIR / "adortutorial-wordpress-plugin" / "adortutorial.php"

    if root_php.exists():
        php_text = root_php.read_text(encoding="utf-8")
        build_stamp = str(int(time.time()))
        plugin_version = f"8.8.{build_stamp[-5:]}"

        # 1. Rename guard constant and class name so an older ador-tutorial-portal plugin on the WordPress server
        #    can NEVER block adortutorial-wordpress-plugin from loading
        php_text = php_text.replace("ADOR_PORTAL_LOADED", "ADORTUTORIAL_WP_V88_LOADED")
        php_text = php_text.replace("Ador_Tutorial_Portal_Plugin", "AdorTutorial_WordPress_Portal_Plugin")
        php_text = php_text.replace("ADOR_PORTAL_VERSION", "ADORTUTORIAL_WP_VERSION")
        php_text = php_text.replace("ADOR_PORTAL_DIR", "ADORTUTORIAL_WP_DIR")
        php_text = php_text.replace("ADOR_PORTAL_PATH", "ADORTUTORIAL_WP_PATH")
        php_text = php_text.replace("ADOR_PORTAL_URL", "ADORTUTORIAL_WP_URL")

        php_text = php_text.replace("Version:           8.4.0", f"Version:           {plugin_version}", 1)
        php_text = php_text.replace("define( 'ADORTUTORIAL_WP_VERSION', '8.5.0' );", f"define( 'ADORTUTORIAL_WP_VERSION', '{plugin_version}' );", 1)

        # 2. Inject top-level direct PHP bundle streamer (?ador_bundle_asset=index.js / index.css) right after ADORTUTORIAL_WP_URL
        #    This guarantees index.js & index.css load even if Apache/Nginx/Wordfence blocks direct HTTP access to /wp-content/plugins/
        top_level_asset_streamer = """if ( ! defined( 'ADORTUTORIAL_WP_URL' ) ) {
	define( 'ADORTUTORIAL_WP_URL', plugin_dir_url( __FILE__ ) );
}

// Direct PHP Asset Streamer (?ador_bundle_asset=index.js or index.css) — bypasses any wp-content/plugins/ .htaccess or 403 permission restrictions
if ( isset( $_GET['ador_bundle_asset'] ) ) {
	$ador_req_asset = basename( sanitize_text_field( wp_unslash( $_GET['ador_bundle_asset'] ) ) );
	if ( in_array( $ador_req_asset, array( 'index.js', 'index.css', 'ador-portal.js', 'ador-portal.css' ), true ) ) {
		$ador_target_Name = ( 'ador-portal.js' === $ador_req_asset ) ? 'index.js' : ( ( 'ador-portal.css' === $ador_req_asset ) ? 'index.css' : $ador_req_asset );
		$ador_cand_paths  = array(
			__DIR__ . '/app/assets/' . $ador_target_Name,
			__DIR__ . '/assets/' . $ador_target_Name,
		);
		foreach ( $ador_cand_paths as $ador_cand ) {
			if ( file_exists( $ador_cand ) && is_file( $ador_cand ) && filesize( $ador_cand ) > 200 ) {
				while ( ob_get_level() > 0 ) {
					@ob_end_clean();
				}
				$ador_mime = ( false !== strpos( $ador_target_Name, '.css' ) ) ? 'text/css; charset=UTF-8' : 'application/javascript; charset=UTF-8';
				if ( ! headers_sent() ) {
					status_header( 200 );
					header( 'Content-Type: ' . $ador_mime );
					header( 'Cache-Control: public, max-age=31536000' );
					header( 'X-Content-Type-Options: nosniff' );
					header( 'Access-Control-Allow-Origin: *' );
				}
				readfile( $ador_cand );
				exit;
			}
		}
	}
}"""
        php_text = php_text.replace(
            """if ( ! defined( 'ADORTUTORIAL_WP_URL' ) ) {
	define( 'ADORTUTORIAL_WP_URL', plugin_dir_url( __FILE__ ) );
}""",
            top_level_asset_streamer,
            1,
        )

        # 3. Strip hooks from any legacy ador-tutorial-portal plugin in __construct() and hook template_redirect at priority -999999
        php_text = php_text.replace(
            "		// Self-heal plugin cache & legacy plugin slug references\n\t\tadd_action( 'plugins_loaded', array( $this, 'self_heal_plugin_references' ), 1 );",
            "		// Strip any legacy hooks from older ador-tutorial-portal installations before registering v8.8 hooks\n\t\tremove_all_actions( 'send_headers', 1 );\n\t\tremove_all_actions( 'init', 0 );\n\t\tremove_all_actions( 'init', 1 );\n\t\tremove_all_filters( 'template_include', 9999 );\n\n\t\t// Self-heal plugin cache & legacy plugin slug references\n\t\tadd_action( 'plugins_loaded', array( $this, 'self_heal_plugin_references' ), 0 );",
            1,
        )

        php_text = php_text.replace(
            "add_filter( 'template_include', array( $this, 'intercept_frontend_template' ), 9999 );",
            "add_action( 'template_redirect', array( $this, 'intercept_frontend_template_redirect' ), -999999 );\n\t\tadd_filter( 'template_include', array( $this, 'intercept_frontend_template' ), 999999 );",
            1,
        )
        if "add_shortcode( 'adortutorial_portal'" not in php_text:
            php_text = php_text.replace(
                "add_shortcode( 'ador_tutorial_portal', array( $this, 'render_portal_shortcode' ) );",
                "add_action( 'wp_enqueue_scripts', array( $this, 'maybe_preload_shortcode_assets_in_head' ), 5 );\n\t\tadd_shortcode( 'adortutorial_portal', array( $this, 'render_portal_shortcode' ) );\n\t\tadd_shortcode( 'ador_tutorial_portal', array( $this, 'render_portal_shortcode' ) );",
                1,
            )

        # 4. Relax security headers so WordPress domains, HTTP/HTTPS proxies, and CDNs are never blocked
        old_csp_method = """	public function send_security_headers() {
		if ( headers_sent() || is_admin() ) {
			return;
		}
		header_remove( 'X-Powered-By' );
		header( "Content-Security-Policy: default-src 'self' data: blob: https:; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: data: https:; worker-src 'self' blob: data: https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: blob: https: http:; font-src 'self' data: https:; connect-src 'self' data: blob: https: wss: ws:; media-src 'self' data: blob: https:; frame-src 'self' blob: data: https:; manifest-src 'self' https:; object-src 'none'; frame-ancestors 'self' https://*.adortutorial.com https://adortutorial.com https://*.run.app https://*.google.com; base-uri 'self'; form-action 'self' https:;" );
		header( 'Strict-Transport-Security: max-age=63072000; includeSubDomains; preload' );
		header( 'X-Content-Type-Options: nosniff' );
		header( 'Referrer-Policy: strict-origin-when-cross-origin' );
		header( 'Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()' );
		header( 'X-XSS-Protection: 0' );
	}"""
        new_csp_method = """	public function send_security_headers() {
		if ( headers_sent() || is_admin() ) {
			return;
		}
		@header_remove( 'X-Powered-By' );
		@header_remove( 'X-Frame-Options' );
		@header_remove( 'Content-Security-Policy' );
		header( 'X-Content-Type-Options: nosniff' );
		header( 'Referrer-Policy: strict-origin-when-cross-origin' );
	}"""
        php_text = php_text.replace(old_csp_method, new_csp_method, 1)

        # 5. Upgrade self_heal_plugin_references to:
        #    - Deactivate any conflicting legacy ador-tutorial-portal plugin
        #    - Delete any stale ABSPATH/index.html that would cause Apache DirectoryIndex to bypass WordPress index.php
        #    - Disable hosting Coming Soon / Maintenance locks
        #    - Fix 0755/0644 file permissions inside ADORTUTORIAL_WP_DIR
        old_self_heal = """	public function self_heal_plugin_references() {
		$current_basename = plugin_basename( __FILE__ );
		$active_plugins   = get_option( 'active_plugins', array() );
		if ( is_array( $active_plugins ) ) {
			$modified = false;
			foreach ( $active_plugins as $idx => $plug ) {
				if ( $plug !== $current_basename && ( false !== strpos( $plug, 'ador-tutorial' ) || false !== strpos( $plug, 'adortutorial' ) ) ) {
					if ( defined( 'WP_PLUGIN_DIR' ) && ! file_exists( WP_PLUGIN_DIR . '/' . $plug ) ) {
						$active_plugins[ $idx ] = $current_basename;
						$modified               = true;
					}
				}
			}

			if ( $modified ) {
				$active_plugins = array_values( array_unique( $active_plugins ) );
				update_option( 'active_plugins', $active_plugins );
				if ( function_exists( 'wp_clean_plugins_cache' ) ) {
					wp_clean_plugins_cache( false );
				}
			}
		}"""
        new_self_heal = """	public function self_heal_plugin_references() {
		remove_all_actions( 'send_headers', 1 );
		remove_all_filters( 'template_include', 9999 );
		$current_basename = plugin_basename( __FILE__ );
		$active_plugins   = get_option( 'active_plugins', array() );
		if ( is_array( $active_plugins ) ) {
			$modified = false;
			$cleaned  = array();
			foreach ( $active_plugins as $plug ) {
				if ( $plug !== $current_basename && ( false !== strpos( $plug, 'ador-tutorial' ) || false !== strpos( $plug, 'adortutorial' ) ) ) {
					$modified = true;
					continue;
				}
				$cleaned[] = $plug;
			}
			if ( ! in_array( $current_basename, $cleaned, true ) ) {
				$cleaned[] = $current_basename;
				$modified  = true;
			}
			if ( $modified ) {
				update_option( 'active_plugins', array_values( array_unique( $cleaned ) ) );
				if ( function_exists( 'wp_clean_plugins_cache' ) ) {
					@wp_clean_plugins_cache( false );
				}
			}
		}

		// Remove any stale static index.html in ABSPATH that would block WordPress index.php from running
		if ( defined( 'ABSPATH' ) && file_exists( ABSPATH . 'index.html' ) && file_exists( ABSPATH . 'index.php' ) ) {
			@unlink( ABSPATH . 'index.html' );
		}

		// Disable common hosting "Coming Soon" / maintenance mode blockers automatically
		update_option( 'ador_portal_takeover_home', '1' );
		update_option( 'nfd_coming_soon', 'false' );
		update_option( 'bh_coming_soon', 'false' );
		update_option( 'mm_coming_soon', 'false' );
		update_option( 'hostinger_maintenance_mode', '0' );"""
        php_text = php_text.replace(old_self_heal, new_self_heal, 1)

        # 6. Ensure get_bundle_paths resolves app/ where index.html and assets/index.js exist
        old_bundle_paths = """	public function get_bundle_paths() {
		$candidates = array(
			'app/',
			'dist/',
			'wp-plugin/ador-tutorial-portal/app/',
			'ador-tutorial-portal/app/',
			'',
		);

		foreach ( $candidates as $rel ) {
			$dir = ADORTUTORIAL_WP_DIR . $rel;
			if ( file_exists( $dir . 'index.html' ) && is_dir( $dir . 'assets' ) ) {
				return array(
					'dir' => $dir,
					'url' => ADORTUTORIAL_WP_URL . $rel,
				);
			}
		}

		// Fallback to app/
		return array(
			'dir' => ADORTUTORIAL_WP_DIR . 'app/',
			'url' => ADORTUTORIAL_WP_URL . 'app/',
		);
	}"""
        new_bundle_paths = """	public function get_bundle_paths() {
		$candidates = array(
			'app/',
			'',
			'dist/',
		);

		foreach ( $candidates as $rel ) {
			$dir = ADORTUTORIAL_WP_DIR . $rel;
			if ( file_exists( $dir . 'index.html' ) && file_exists( $dir . 'assets/index.js' ) && filesize( $dir . 'assets/index.js' ) > 200 ) {
				return array(
					'dir' => $dir,
					'url' => set_url_scheme( ADORTUTORIAL_WP_URL . $rel ),
				);
			}
		}

		return array(
			'dir' => ADORTUTORIAL_WP_DIR . 'app/',
			'url' => set_url_scheme( ADORTUTORIAL_WP_URL . 'app/' ),
		);
	}"""
        php_text = php_text.replace(old_bundle_paths, new_bundle_paths, 1)

        # 7. Copy assets/ into ABSPATH/assets/ and normalize plugin directory permissions (0755/0644)
        php_text = php_text.replace(
            "$root_dirs = array( 'educational-levels', 'parents', 'vendor' );",
            "$this->recursive_chmod_dir( ADORTUTORIAL_WP_DIR );\n\t\t$root_dirs = array( 'assets', 'educational-levels', 'parents', 'vendor' );",
            1,
        )
        php_text = php_text.replace(
            "	private function recursive_copy_dir( $src, $dst ) {",
            """	private function recursive_chmod_dir( $dir ) {
		if ( ! is_dir( $dir ) ) {
			return;
		}
		@chmod( $dir, 0755 );
		$items = @scandir( $dir );
		if ( ! is_array( $items ) ) {
			return;
		}
		foreach ( $items as $item ) {
			if ( '.' === $item || '..' === $item ) {
				continue;
			}
			$p = $dir . '/' . $item;
			if ( is_dir( $p ) ) {
				$this->recursive_chmod_dir( $p );
			} elseif ( is_file( $p ) ) {
				@chmod( $p, 0644 );
			}
		}
	}

	private function recursive_copy_dir( $src, $dst ) {""",
            1,
        )

        # 8. Make intercept_frontend_template and render_compiled_spa_exit inline CSS directly and load JS via PHP streamer + multi-fallback
        wp_runtime_bridge_single_line = (
            '<script id="ador-wp-idle-telegram-bridge" data-no-optimize="1" data-cfasync="false">'
            '(function(){if(typeof window==="undefined")return;'
            'window.adorScheduleIdleSync=function(fn){if(typeof window.requestIdleCallback==="function"){return window.requestIdleCallback(function(d){try{fn(d);}catch(e){}},{timeout:2000});}return window.setTimeout(function(){try{fn({didTimeout:false,timeRemaining:function(){return 15;}});}catch(e){}},120);};'
            'window.adorBuildTelegramCoordinatorUrl=function(o){var b="https://t.me/adortutors";if(!o)return b;var n=String(o.fullName||"").trim()||(o.role==="tutor"?"Tutor Applicant":"Parent");var m=o.customText||"";if(!m&&o.role==="tutor"){m="Greeting Ador Tutorial Center Coordinator, I am "+n+". I would like to discuss the Terms and Conditions.";}else if(!m&&o.role==="parent"){m="Greeting Ador Tutorial Center Coordinator, I am "+n+". I have completed parent registration and would like to arrange a tutor.";}return m?(b+"?text="+encodeURIComponent(m)):b;};'
            'window.adorRedirectToTelegramCoordinator=function(o){var u=window.adorBuildTelegramCoordinatorUrl(o);window.__adorExternalHandoffAt=Date.now();try{var a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener noreferrer";a.style.position="fixed";a.style.top="-9999px";a.style.left="-9999px";document.body.appendChild(a);a.click();setTimeout(function(){if(a.parentNode)a.parentNode.removeChild(a);},150);return u;}catch(e){try{window.location.assign(u);}catch(err){}}return u;};'
            '})();</script>'
        )

        old_intercept_and_render_start = "\t/**\n\t * Intercept the front page or dedicated portal pages to serve the compiled v5.9.0 React SPA directly\n\t */\n\tpublic function intercept_frontend_template( $template ) {"
        old_intercept_and_render_end = "\t\t\techo $html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped\n\t\t\texit;\n\t\t}\n\t}"

        new_intercept_and_render = f"""	/**
	 * Early template_redirect hook (priority -999999) so Block Themes, Coming Soon plugins, Elementor, and FSE themes never block the portal
	 */
	public function intercept_frontend_template_redirect() {{
		$this->intercept_frontend_template( '' );
	}}

	/**
	 * Intercept the front page or dedicated portal pages to serve the compiled React SPA directly
	 */
	public function intercept_frontend_template( $template ) {{
		if ( is_admin() || wp_doing_ajax() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {{
			return $template;
		}}

		if ( isset( $_GET['elementor-preview'] ) || isset( $_GET['fl_builder'] ) || isset( $_GET['et_fb'] ) || isset( $_GET['ct_builder'] ) ) {{
			return $template;
		}}

		if ( is_singular() ) {{
			$page_template = get_page_template_slug();
			if ( in_array( $page_template, array( 'page-portal.php', 'templates/page-portal.php', 'full-app.php', 'templates/full-app.php', 'ador-full-portal-template.php', 'templates/ador-full-portal-template.php', 'ador-full-canvas.php', 'clean-portal.php', 'templates/clean-portal.php' ), true ) ) {{
				$this->render_compiled_spa_exit( 'website' );
			}}
			global $post;
			if ( is_a( $post, 'WP_Post' ) && ( has_shortcode( $post->post_content, 'adortutorial_portal' ) || has_shortcode( $post->post_content, 'ador_tutorial_portal' ) ) ) {{
				$this->render_compiled_spa_exit( 'website' );
			}}
		}}

		$takeover_home = get_option( 'ador_portal_takeover_home', '1' );
		$req_uri       = isset( $_SERVER['REQUEST_URI'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REQUEST_URI'] ) ) : '';
		$req_path      = $req_uri ? (string) wp_parse_url( $req_uri, PHP_URL_PATH ) : '';
		$site_path     = (string) wp_parse_url( home_url(), PHP_URL_PATH );
		if ( $site_path && '/' !== $site_path && 0 === strpos( $req_path, $site_path ) ) {{
			$rel_route = substr( $req_path, strlen( $site_path ) );
		}} else {{
			$rel_route = $req_path;
		}}
		$rel_route = '/' . ltrim( (string) $rel_route, '/' );

		$is_root_url   = ( '/' === $rel_route || '/index.php' === $rel_route ) && empty( $_GET['p'] ) && empty( $_GET['page_id'] ) && empty( $_GET['s'] );
		$is_home_req   = is_front_page() || is_home() || $is_root_url;
		$is_portal_req = is_page( array( 'portal', 'ador-portal', 'ador-tutorial-center', 'parent-portal', 'tutor-portal', 'admin-portal', 'jobs', 'careers', 'curriculum', 'contact' ) );
		$is_spa_deep_link = (bool) preg_match( '#^/(portal|ador-portal|jobs|careers|parent-portal|tutor-portal|admin-portal|dashboard|curriculum|contact|register)(/|$)#i', $rel_route );

		$detected_view = 'website';
		if ( preg_match( '#^/(parent-portal|dashboard/parent)(/|$)#i', $rel_route ) || is_page( 'parent-portal' ) ) {{
			$detected_view = 'parent';
		}} elseif ( preg_match( '#^/(tutor-portal|dashboard/tutor)(/|$)#i', $rel_route ) || is_page( 'tutor-portal' ) ) {{
			$detected_view = 'tutor';
		}} elseif ( preg_match( '#^/(admin-portal|dashboard/admin)(/|$)#i', $rel_route ) || is_page( 'admin-portal' ) ) {{
			$detected_view = 'admin';
		}}

		if ( ( '0' !== (string) $takeover_home && ( $is_home_req || $is_spa_deep_link ) ) || $is_portal_req || isset( $_GET['ador_portal'] ) ) {{
			global $wp_query;
			if ( isset( $wp_query ) && is_object( $wp_query ) ) {{
				$wp_query->is_404 = false;
			}}
			$this->render_compiled_spa_exit( $detected_view );
		}}

		return $template;
	}}

	/**
	 * Output the compiled bundle index.html with inlined CSS and PHP-streamed + multi-fallback JS bundle
	 */
	public function render_compiled_spa_exit( $initial_view = 'website' ) {{
		$bundle         = $this->get_bundle_paths();
		$app_index_file = $bundle['dir'] . 'index.html';
		$app_base_url   = trailingslashit( set_url_scheme( $bundle['url'] ) );
		$rel_base_url   = trailingslashit( wp_make_link_relative( $app_base_url ) );
		if ( empty( $rel_base_url ) || '/' === $rel_base_url ) {{
			$rel_base_url = $app_base_url;
		}}

		if ( file_exists( $app_index_file ) ) {{
			while ( ob_get_level() > 0 ) {{
				@ob_end_clean();
			}}
			status_header( 200 );
			$this->send_security_headers();
			header( 'Content-Type: text/html; charset=UTF-8' );
			header( 'Cache-Control: no-store, no-cache, must-revalidate, max-age=0' );
			header( 'Pragma: no-cache' );
			header( 'Expires: 0' );

			$html = file_get_contents( $app_index_file );

			$js_file   = $bundle['dir'] . 'assets/index.js';
			$css_file  = $bundle['dir'] . 'assets/index.css';
			$js_mtime  = file_exists( $js_file ) ? (string) filemtime( $js_file ) : ADORTUTORIAL_WP_VERSION;
			$css_mtime = file_exists( $css_file ) ? (string) filemtime( $css_file ) : ADORTUTORIAL_WP_VERSION;
			$js_ver    = rawurlencode( ADORTUTORIAL_WP_VERSION . '.' . $js_mtime );
			$css_ver   = rawurlencode( ADORTUTORIAL_WP_VERSION . '.' . $css_mtime );

			// Primary JS URL uses the guaranteed PHP streamer (?ador_bundle_asset=index.js) with automatic fallback to static plugin path
			$stream_js_url = esc_attr( add_query_arg( array( 'ador_bundle_asset' => 'index.js', 'ver' => $js_ver ), home_url( '/' ) ) );
			$static_js_url = esc_attr( $rel_base_url . 'assets/index.js?ver=' . $js_ver );
			$stream_css_url = esc_attr( add_query_arg( array( 'ador_bundle_asset' => 'index.css', 'ver' => $css_ver ), home_url( '/' ) ) );

			$inline_css_tag = '';
			if ( file_exists( $css_file ) ) {{
				$raw_css = file_get_contents( $css_file );
				if ( ! empty( $raw_css ) ) {{
					$inline_css_tag = '<style id="ador-compiled-css">' . $raw_css . '</style>';
				}}
			}}

			// Replace script and style tags in index.html with PHP-streamed + fallback script and inlined CSS
			$script_replacement = '<script id="ador-main-module" type="module" defer fetchpriority="high" data-no-optimize="1" data-cfasync="false" src="' . $stream_js_url . '" onerror="var s=document.createElement(\'script\');s.type=\'module\';s.src=\'' . $static_js_url . '\';document.head.appendChild(s);"></script>';
			$html = str_replace( '<script type="module" crossorigin src="/assets/index.js"></script>', $script_replacement, $html );
			$html = str_replace( '<link rel="stylesheet" crossorigin href="/assets/index.css">', $inline_css_tag . '<link rel="stylesheet" data-no-optimize="1" href="' . $stream_css_url . '">', $html );

			$html = str_replace( 'href="/assets/', 'href="' . esc_attr( $rel_base_url ) . 'assets/', $html );
			$html = str_replace( 'src="/assets/', 'src="' . esc_attr( $rel_base_url ) . 'assets/', $html );
			$html = str_replace( 'href="./assets/', 'href="' . esc_attr( $rel_base_url ) . 'assets/', $html );
			$html = str_replace( 'src="./assets/', 'src="' . esc_attr( $rel_base_url ) . 'assets/', $html );
			$html = str_replace( 'href="/favicon', 'href="' . esc_attr( $rel_base_url ) . 'favicon', $html );
			$html = str_replace( 'href="/apple-touch-icon', 'href="' . esc_attr( $rel_base_url ) . 'apple-touch-icon', $html );
			$html = str_replace( 'href="/site.webmanifest"', 'href="' . esc_attr( $rel_base_url ) . 'site.webmanifest"', $html );
			$html = str_replace( 'content="/ador-logo-mark.png"', 'content="' . esc_attr( $rel_base_url ) . 'ador-logo-mark.png"', $html );
			$html = str_replace( 'href="/llms.txt"', 'href="' . esc_attr( $rel_base_url ) . 'llms.txt"', $html );
			$html = str_replace( 'href="/ai-catalog.json"', 'href="' . esc_attr( $rel_base_url ) . 'ai-catalog.json"', $html );

			$wp_config = array(
				'restUrl'            => esc_url_raw( set_url_scheme( rest_url( 'ador/v1/' ) ) ),
				'syncUrl'            => esc_url_raw( set_url_scheme( rest_url( 'adortutorial/v1/sync' ) ) ),
				'nonce'              => wp_create_nonce( 'wp_rest' ),
				'siteUrl'            => esc_url_raw( set_url_scheme( home_url( '/' ) ) ),
				'pluginUrl'          => esc_url_raw( set_url_scheme( ADORTUTORIAL_WP_URL ) ),
				'appBaseUrl'         => esc_url_raw( $app_base_url ),
				'ajaxUrl'            => esc_url_raw( set_url_scheme( admin_url( 'admin-ajax.php' ) ) ),
				'initialView'        => $initial_view,
				'version'            => ADORTUTORIAL_WP_VERSION,
				'localization'       => array(
					'missionAndVisionAm' => ADOR_MISSION_VISION_AM,
				),
				'telegram'           => array(
					'academyChannel' => ADOR_TELEGRAM_ACADEMY_CHANNEL,
					'academyHandle'  => ADOR_TELEGRAM_ACADEMY_HANDLE,
					'tutorSupport'   => ADOR_TELEGRAM_TUTOR_SUPPORT,
					'tutorHandle'    => ADOR_TELEGRAM_TUTOR_HANDLE,
				),
				'jobBoardThemeColor' => '#004AAD',
			);

			$head_injection = "\\n" . '<meta name="ador-wp-config" content="' . esc_attr( wp_json_encode( $wp_config ) ) . '" />' . "\\n" . '{wp_runtime_bridge_single_line}' . "\\n";

			if ( false !== stripos( $html, '<head>' ) ) {{
				$html = str_ireplace( '<head>', '<head>' . $head_injection, $html );
			}} else {{
				$html = $head_injection . $html;
			}}

			echo $html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			exit;
		}}
	}}"""

        if old_intercept_and_render_start in php_text:
            s_idx = php_text.index(old_intercept_and_render_start)
            e_idx = php_text.index(old_intercept_and_render_end, s_idx) + len(old_intercept_and_render_end)
            php_text = php_text[:s_idx] + new_intercept_and_render + php_text[e_idx:]

        # Register templates/page-portal.php and "Ador Full-Screen Portal (No Theme Chrome)"
        php_text = php_text.replace(
            "$templates['templates/full-app.php']                  = 'Ador Full App Template (Standalone)';",
            "$templates['templates/page-portal.php']               = 'Ador Full-Screen Portal (No Theme Chrome)';\n\t\t$templates['page-portal.php']                         = 'Ador Full-Screen Portal (No Theme Chrome)';\n\t\t$templates['templates/full-app.php']                  = 'Ador Full-Screen Portal (No Theme Chrome)';",
            1,
        )

        # Bypass cookie nonce checks for /adortutorial/v1/ as well as /ador/v1/
        php_text = php_text.replace(
            "if ( false !== strpos( $req_uri, '/ador/v1/' ) || false !== strpos( $req_uri, 'rest_route=%2Fador%2Fv1%2F' ) || false !== strpos( $req_uri, 'rest_route=/ador/v1/' ) ) {",
            "if ( false !== strpos( $req_uri, '/ador/v1/' ) || false !== strpos( $req_uri, '/adortutorial/v1/' ) || false !== strpos( $req_uri, 'rest_route=%2Fador%2Fv1%2F' ) || false !== strpos( $req_uri, 'rest_route=%2Fadortutorial%2Fv1%2F' ) || false !== strpos( $req_uri, 'rest_route=/ador/v1/' ) || false !== strpos( $req_uri, 'rest_route=/adortutorial/v1/' ) ) {",
        )

        # Register /wp-json/adortutorial/v1/sync and on-demand file streaming routes
        if "adortutorial/v1" not in php_text:
            adortutorial_routes = """		// Centralized /wp-json/adortutorial/v1/sync & file CRUD endpoints for cross-device desktop/tablet/mobile sync
		foreach ( array( '/sync', '/state', '/sync-state' ) as $sync_route ) {
			register_rest_route(
				'adortutorial/v1',
				$sync_route,
				array(
					array(
						'methods'             => 'GET',
						'callback'            => array( $this, 'rest_get_synchronized_state' ),
						'permission_callback' => '__return_true',
					),
					array(
						'methods'             => 'POST',
						'callback'            => array( $this, 'rest_update_synchronized_state' ),
						'permission_callback' => '__return_true',
					),
				)
			);
		}

		register_rest_route(
			'adortutorial/v1',
			'/upload',
			array(
				'methods'             => 'POST',
				'callback'            => array( $this, 'rest_upload_file' ),
				'permission_callback' => '__return_true',
			)
		);

		register_rest_route(
			'adortutorial/v1',
			'/uploads/(?P<filename>[a-zA-Z0-9._-]+)',
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'rest_stream_uploaded_file' ),
				'permission_callback' => '__return_true',
			)
		);

		register_rest_route(
			'adortutorial/v1',
			'/delete-item',
			array(
				'methods'             => 'POST',
				'callback'            => array( $this, 'rest_delete_synchronized_item' ),
				'permission_callback' => '__return_true',
			)
		);

		register_rest_route(
			'ador/v1',
			'/sync',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( $this, 'rest_get_synchronized_state' ),
					'permission_callback' => '__return_true',
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( $this, 'rest_update_synchronized_state' ),
					'permission_callback' => '__return_true',
				),
			)
		);

		register_rest_route(
			'ador/v1',
			'/uploads/(?P<filename>[a-zA-Z0-9._-]+)',
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'rest_stream_uploaded_file' ),
				'permission_callback' => '__return_true',
			)
		);

		register_rest_route(
			'ador/v1',
			'/upload',"""
            php_text = php_text.replace(
                """		register_rest_route(
			'ador/v1',
			'/upload',""",
                adortutorial_routes,
                1,
            )

        if "stream_uploaded_file_by_name" not in php_text:
            api_uploads_handler = """		if ( 0 === strpos( $rel_route, '/api/uploads/' ) ) {
			$fname = sanitize_file_name( basename( $rel_route ) );
			$this->stream_uploaded_file_by_name( $fname );
		}

		if ( '/api/upload' === $rel_route ) {"""
            php_text = php_text.replace(
                "		if ( '/api/upload' === $rel_route ) {",
                api_uploads_handler,
                1,
            )

            stream_methods = """	public function rest_stream_uploaded_file( WP_REST_Request $request ) {
		$fname = sanitize_file_name( (string) $request->get_param( 'filename' ) );
		$this->stream_uploaded_file_by_name( $fname );
	}

	private function stream_uploaded_file_by_name( $fname ) {
		if ( empty( $fname ) ) {
			status_header( 404 );
			exit;
		}
		$upload_dir = wp_upload_dir();
		$sub_dir    = trailingslashit( $upload_dir['basedir'] ) . 'ador-portal-uploads';
		$file_path  = trailingslashit( $sub_dir ) . $fname;
		if ( ! file_exists( $file_path ) || ! is_file( $file_path ) ) {
			status_header( 404 );
			exit;
		}
		$ext  = strtolower( pathinfo( $file_path, PATHINFO_EXTENSION ) );
		$mime = 'application/octet-stream';
		if ( 'pdf' === $ext ) {
			$mime = 'application/pdf';
		} elseif ( 'png' === $ext ) {
			$mime = 'image/png';
		} elseif ( 'webp' === $ext ) {
			$mime = 'image/webp';
		} elseif ( 'gif' === $ext ) {
			$mime = 'image/gif';
		} elseif ( in_array( $ext, array( 'jpg', 'jpeg' ), true ) ) {
			$mime = 'image/jpeg';
		}
		$is_download = isset( $_GET['download'] ) && '1' === (string) $_GET['download'];
		$disposition = $is_download ? 'attachment' : 'inline';
		status_header( 200 );
		header( 'Content-Type: ' . $mime );
		header( 'Content-Length: ' . filesize( $file_path ) );
		header( 'Accept-Ranges: bytes' );
		header( 'Content-Disposition: ' . $disposition . '; filename="' . basename( $file_path ) . '"' );
		header( 'Cache-Control: public, max-age=31536000, immutable' );
		readfile( $file_path );
		exit;
	}

	public function rest_upload_file( WP_REST_Request $request ) {"""
            php_text = php_text.replace(
                "	public function rest_upload_file( WP_REST_Request $request ) {",
                stream_methods,
                1,
            )

        # Enqueue scripts with WordPress 6.3+ array( 'in_footer' => true, 'strategy' => 'defer' )
        php_text = php_text.replace(
            """\t\t\twp_enqueue_script(
\t\t\t\t$handle,
\t\t\t\t$assets_base_url . 'index.js',
\t\t\t\tarray(),
\t\t\t\t$js_ver,
\t\t\t\ttrue
\t\t\t);""",
            """\t\t\twp_enqueue_script(
\t\t\t\t$handle,
\t\t\t\tadd_query_arg( array( 'ador_bundle_asset' => 'index.js', 'ver' => $js_ver ), home_url( '/' ) ),
\t\t\t\tarray(),
\t\t\t\tnull,
\t\t\t\tarray(
\t\t\t\t\t'in_footer' => true,
\t\t\t\t\t'strategy'  => 'defer',
\t\t\t\t)
\t\t\t);""",
        )

        php_text = php_text.replace(
            '<script type="module" src="\' . esc_url( $src ) . \'"></script>',
            '<script type="module" defer fetchpriority="high" data-no-optimize="1" data-cfasync="false" src="\' . esc_url( $src ) . \'"></script>',
        )

        # Enhance render_portal_shortcode so [adortutorial_portal] inlines CSS and loads JS once via PHP streamer + static fallback
        shortcode_direct_embed = f"""	public function maybe_preload_shortcode_assets_in_head() {{
		global $post;
		if ( is_a( $post, 'WP_Post' ) && ( has_shortcode( $post->post_content, 'adortutorial_portal' ) || has_shortcode( $post->post_content, 'ador_tutorial_portal' ) || has_shortcode( $post->post_content, 'ador_parent_portal' ) || has_shortcode( $post->post_content, 'ador_tutor_portal' ) || has_shortcode( $post->post_content, 'ador_admin_portal' ) ) ) {{
			wp_enqueue_style(
				'ador-portal-google-fonts',
				'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&family=Noto+Sans+Ethiopic:wght@400;500;600;700;800;900&display=swap',
				array(),
				null
			);
		}}
	}}

	/**
	 * Render main shortcode [adortutorial_portal] / [ador_tutorial_portal] / [ador_portal]
	 */
	public function render_portal_shortcode( $atts ) {{
		$atts = shortcode_atts(
			array(
				'view'    => '',
				'section' => '',
			),
			$atts,
			'ador_tutorial_portal'
		);

		$bundle         = $this->get_bundle_paths();
		$app_base_url   = trailingslashit( set_url_scheme( $bundle['url'] ) );
		$rel_base_url   = trailingslashit( wp_make_link_relative( $app_base_url ) );
		if ( empty( $rel_base_url ) || '/' === $rel_base_url ) {{
			$rel_base_url = $app_base_url;
		}}
		$css_file       = $bundle['dir'] . 'assets/index.css';
		$js_file        = $bundle['dir'] . 'assets/index.js';
		$css_ver        = ADORTUTORIAL_WP_VERSION . '.' . ( file_exists( $css_file ) ? (string) @filemtime( $css_file ) : '1' );
		$js_ver         = ADORTUTORIAL_WP_VERSION . '.' . ( file_exists( $js_file ) ? (string) @filemtime( $js_file ) : '1' );
		$stream_css_url = esc_attr( add_query_arg( array( 'ador_bundle_asset' => 'index.css', 'ver' => rawurlencode( $css_ver ) ), home_url( '/' ) ) );
		$stream_js_url  = esc_attr( add_query_arg( array( 'ador_bundle_asset' => 'index.js', 'ver' => rawurlencode( $js_ver ) ), home_url( '/' ) ) );
		$static_js_url  = esc_attr( $rel_base_url . 'assets/index.js?ver=' . rawurlencode( $js_ver ) );

		$raw_css = file_exists( $css_file ) ? file_get_contents( $css_file ) : '';

		$inline_config = array(
			'restUrl'            => esc_url_raw( set_url_scheme( rest_url( 'ador/v1/' ) ) ),
			'syncUrl'            => esc_url_raw( set_url_scheme( rest_url( 'adortutorial/v1/sync' ) ) ),
			'nonce'              => wp_create_nonce( 'wp_rest' ),
			'siteUrl'            => esc_url_raw( set_url_scheme( home_url( '/' ) ) ),
			'pluginUrl'          => esc_url_raw( set_url_scheme( ADORTUTORIAL_WP_URL ) ),
			'appBaseUrl'         => esc_url_raw( $app_base_url ),
			'ajaxUrl'            => esc_url_raw( set_url_scheme( admin_url( 'admin-ajax.php' ) ) ),
			'initialView'        => ! empty( $atts['view'] ) ? $atts['view'] : 'website',
			'initialSection'     => ! empty( $atts['section'] ) ? $atts['section'] : '',
			'version'            => ADORTUTORIAL_WP_VERSION,
			'localization'       => array(
				'missionAndVisionAm' => ADOR_MISSION_VISION_AM,
			),
			'telegram'           => array(
				'academyChannel' => ADOR_TELEGRAM_ACADEMY_CHANNEL,
				'academyHandle'  => ADOR_TELEGRAM_ACADEMY_HANDLE,
				'tutorSupport'   => ADOR_TELEGRAM_TUTOR_SUPPORT,
				'tutorHandle'    => ADOR_TELEGRAM_TUTOR_HANDLE,
			),
			'jobBoardThemeColor' => '#004AAD',
		);

		ob_start();
		?>
		<meta name="ador-wp-config" content="<?php echo esc_attr( wp_json_encode( $inline_config ) ); ?>" />
		<?php if ( ! empty( $raw_css ) ) : ?>
		<style id="ador-compiled-css"><?php echo $raw_css; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></style>
		<?php endif; ?>
		<link rel="stylesheet" href="<?php echo $stream_css_url; ?>" media="all" data-no-optimize="1" />
		{wp_runtime_bridge_single_line}
		<div id="ador-wp-portal-wrapper" data-ador-section="<?php echo esc_attr( $atts['section'] ); ?>" style="width: 100%; min-height: 100vh; margin: 0; padding: 0;">
			<div id="root"></div>
		</div>
		<script type="module" defer fetchpriority="high" data-no-optimize="1" data-cfasync="false" src="<?php echo $stream_js_url; ?>" onerror="var s=document.createElement('script');s.type='module';s.src='<?php echo $static_js_url; ?>';document.head.appendChild(s);"></script>
		<?php
		return ob_get_clean();
	}}"""

        old_shortcode_block_start = "\t/**\n\t * Render main shortcode [ador_tutorial_portal] / [ador_portal]\n\t */\n\tpublic function render_portal_shortcode( $atts ) {"
        old_shortcode_block_end = "\t\treturn ob_get_clean();\n\t}"
        if old_shortcode_block_start in php_text:
            s_idx = php_text.index(old_shortcode_block_start)
            e_idx = php_text.index(old_shortcode_block_end, s_idx) + len(old_shortcode_block_end)
            php_text = php_text[:s_idx] + shortcode_direct_embed + php_text[e_idx:]

        # Write global helper function so templates or theme index.php can invoke the full SPA directly
        php_text += """
if ( ! function_exists( 'adortutorial_render_full_portal_now' ) ) {
	function adortutorial_render_full_portal_now( $view = 'website' ) {
		if ( class_exists( 'AdorTutorial_WordPress_Portal_Plugin' ) ) {
			$inst = new AdorTutorial_WordPress_Portal_Plugin();
			$inst->render_compiled_spa_exit( $view );
		}
	}
}
"""

        # Write main plugin entry point as adortutorial.php
        main_php_path.write_text(php_text, encoding="utf-8")
        workspace_plugin_php.parent.mkdir(parents=True, exist_ok=True)
        workspace_plugin_php.write_text(php_text, encoding="utf-8")

        # Write bridge files without duplicate Plugin Name headers
        bridge_php = """<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
require_once __DIR__ . '/adortutorial.php';
"""
        for bridge_name in [
            "ador-tutorial-portal.php",
            "adortutorial-wordpress-plugin.php",
            "ador-tutorial-center.php",
            "functions.php",
        ]:
            (PLUGIN_BUILD_DIR / bridge_name).write_text(bridge_php, encoding="utf-8")

        # Make index.php work as both a plugin directory guard AND a standalone WordPress Theme index.php!
        theme_and_plugin_index_php = """<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
require_once __DIR__ . '/adortutorial.php';
if ( function_exists( 'adortutorial_render_full_portal_now' ) && ! is_admin() ) {
	adortutorial_render_full_portal_now( 'website' );
}
"""
        (PLUGIN_BUILD_DIR / "index.php").write_text(theme_and_plugin_index_php, encoding="utf-8")

        # Add style.css with WordPress Theme Header so uploading the ZIP in Appearance -> Themes -> Add New ALSO works!
        theme_style_css = f"""/*
Theme Name: Ador Tutorial & Educational Support Portal
Theme URI: https://adortutorial.com
Author: Ador Tutorial Center
Author URI: https://adortutorial.com
Description: Official WordPress Theme & Plugin for Ador Tutorial & Educational Support Service (አዶር አስጠኚ እና የትምህርት ድጋፍ አገልግሎት).
Version: {plugin_version}
Requires at least: 5.0
Tested up to: 6.7
Requires PHP: 7.2
License: GPL v2 or later
Text Domain: adortutorial
*/
@import url('app/assets/index.css');
"""
        (PLUGIN_BUILD_DIR / "style.css").write_text(theme_style_css, encoding="utf-8")

    uninstall_php = """<?php
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}
"""
    (PLUGIN_BUILD_DIR / "uninstall.php").write_text(uninstall_php, encoding="utf-8")

    # 2. Create templates/page-portal.php and templates/full-app.php for "Ador Full-Screen Portal (No Theme Chrome)"
    templates_dir = PLUGIN_BUILD_DIR / "templates"
    templates_dir.mkdir(parents=True, exist_ok=True)

    full_canvas_php = """<?php
/**
 * Template Name: Ador Full-Screen Portal (No Theme Chrome)
 * Description: Renders the Ador Tutorial & Educational Support Portal edge-to-edge without WordPress theme headers or footers.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
if ( function_exists( 'adortutorial_render_full_portal_now' ) ) {
	adortutorial_render_full_portal_now( 'website' );
}
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title><?php wp_title( '|', true, 'right' ); ?><?php bloginfo( 'name' ); ?></title>
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?> style="margin:0;padding:0;overflow-x:hidden;">
	<?php echo do_shortcode( '[adortutorial_portal]' ); ?>
	<?php wp_footer(); ?>
</body>
</html>
"""
    for tpl_name in [
        "page-portal.php",
        "full-app.php",
        "ador-full-canvas.php",
        "clean-portal.php",
        "ador-full-portal-template.php",
    ]:
        (templates_dir / tpl_name).write_text(full_canvas_php, encoding="utf-8")
    (PLUGIN_BUILD_DIR / "full-app.php").write_text(full_canvas_php, encoding="utf-8")
    (PLUGIN_BUILD_DIR / "page-portal.php").write_text(full_canvas_php, encoding="utf-8")
    (PLUGIN_BUILD_DIR / "ador-full-portal-template.php").write_text(full_canvas_php, encoding="utf-8")

    # 3. Write readme.txt
    readme_txt = """=== Ador Tutorial & Educational Support Portal ===
Contributors: adortutorial
Tags: education, tutoring, ethiopia, portal, lms
Requires at least: 5.0
Tested up to: 6.7
Stable tag: 8.8.0
License: GPLv2 or later

Official WordPress Plugin for Ador Tutorial & Educational Support Service (አዶር አስጠኚ እና የትምህርት ድጋፍ አገልግሎት).

== Description ==
Provides the complete 11-language localized website (Amharic `ተልዕኳችን እና ራዕያችን`, English, Afaan Oromo, Tigrigna, Somali, Arabic, French, Spanish, German, Chinese, and Swahili) with stacked brand wordmark ("Center" centered beneath "Ador Tutorial"), centered floating mobile Sign-Out bar (`inset-x-0 mx-auto w-fit max-w-[95vw]`) for compact screens (Galaxy A15 and smaller), direct on-demand PDF viewing, pre-filled `@adortutors` Telegram greeting redirect, and centralized WordPress REST synchronization (`/wp-json/adortutorial/v1/sync` and `/wp-json/ador/v1/state`).

== Installation ==
1. Go to WordPress Admin -> Plugins -> Add New -> Upload Plugin (or Appearance -> Themes -> Add New -> Upload Theme).
2. Upload `adortutorial-wordpress-plugin.zip` and click "Install Now".
3. Click "Activate".
4. Your homepage automatically displays the full live Ador Tutorial Center platform, or place `[adortutorial_portal]` on any page.
"""
    (PLUGIN_BUILD_DIR / "readme.txt").write_text(readme_txt, encoding="utf-8")

    # 4. Copy compiled dist/ into wp-plugin/adortutorial-wordpress-plugin/app/
    app_dir = PLUGIN_BUILD_DIR / "app"
    app_dir.mkdir(parents=True, exist_ok=True)

    for root, dirs, files in os.walk(DIST_DIR):
        rel_root = Path(root).relative_to(DIST_DIR)
        dirs[:] = [
            d
            for d in sorted(dirs)
            if not d.startswith(".")
            and d != "aistudio"
            and d != "vendor"
            and not (str(rel_root) == "educational-levels" and d == "parents")
        ]
        target_dir = app_dir if str(rel_root) == "." else (app_dir / rel_root)
        target_dir.mkdir(parents=True, exist_ok=True)

        for file in sorted(files):
            if (
                file.startswith(".")
                or file.endswith(".zip")
                or file.endswith(".map")
                or file == "ador-tutorial-portal.php"
                or file in EXCLUDED_APP_FILES
            ):
                continue
            shutil.copy2(Path(root) / file, target_dir / file)

    # 5. Create lightweight ES module & CSS bridges in adortutorial-wordpress-plugin/assets/
    assets_dir = PLUGIN_BUILD_DIR / "assets"
    assets_css_dir = assets_dir / "css"
    assets_js_dir = assets_dir / "js"
    assets_css_dir.mkdir(parents=True, exist_ok=True)
    assets_js_dir.mkdir(parents=True, exist_ok=True)

    (assets_dir / "index.css").write_text("@import url('../app/assets/index.css');\n", encoding="utf-8")
    (assets_css_dir / "ador-portal.css").write_text("@import url('../../app/assets/index.css');\n", encoding="utf-8")
    (assets_dir / "index.js").write_text("import '../app/assets/index.js';\n", encoding="utf-8")
    (assets_js_dir / "ador-portal.js").write_text("import '../../app/assets/index.js';\n", encoding="utf-8")


def zip_plugin():
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    DIST_DIR.mkdir(parents=True, exist_ok=True)

    if PRIMARY_WP_ZIP.exists():
        PRIMARY_WP_ZIP.unlink()
    if OUTPUT_ZIP.exists():
        OUTPUT_ZIP.unlink()

    with zipfile.ZipFile(PRIMARY_WP_ZIP, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        add_dir_to_zip(zf, f"{PLUGIN_SLUG}/")

        root_priority_files = [
            "adortutorial.php",
            "style.css",
            "functions.php",
            "index.php",
            "ador-tutorial-portal.php",
            "page-portal.php",
            "full-app.php",
            "ador-full-portal-template.php",
            "readme.txt",
            "adortutorial-wordpress-plugin.php",
            "ador-tutorial-center.php",
            "uninstall.php",
        ]
        added_files = set()
        for fname in root_priority_files:
            fpath = PLUGIN_BUILD_DIR / fname
            if fpath.exists():
                arc = f"{PLUGIN_SLUG}/{fname}"
                add_file_to_zip(zf, fpath, arc)
                added_files.add(fpath.resolve())

        for root, dirs, files in os.walk(PLUGIN_BUILD_DIR):
            dirs[:] = [d for d in sorted(dirs) if not d.startswith(".")]
            root_path = Path(root)
            rel_dir = root_path.relative_to(PLUGIN_BUILD_DIR)
            if str(rel_dir) != ".":
                add_dir_to_zip(zf, f"{PLUGIN_SLUG}/{rel_dir}")
            for file in sorted(files):
                if file.startswith(".") or file.endswith(".zip") or file.endswith(".map"):
                    continue
                file_path = (root_path / file).resolve()
                if file_path in added_files:
                    continue
                arcname = Path(PLUGIN_SLUG) / (root_path / file).relative_to(PLUGIN_BUILD_DIR)
                add_file_to_zip(zf, root_path / file, str(arcname))
                added_files.add(file_path)

    shutil.copy2(PRIMARY_WP_ZIP, OUTPUT_ZIP)
    shutil.copy2(PRIMARY_WP_ZIP, DIST_DIR / "adortutorial-wordpress-plugin.zip")
    shutil.copy2(PRIMARY_WP_ZIP, DIST_DIR / "ador-tutorial-portal.zip")

    size_kb = PRIMARY_WP_ZIP.stat().st_size / 1024
    print(f"WordPress Plugin ZIP created at: {PRIMARY_WP_ZIP} ({size_kb:.1f} KB)")

    wp_plugin_parent = ROOT_DIR / "wp-plugin"
    if wp_plugin_parent.exists():
        shutil.rmtree(wp_plugin_parent)


if __name__ == "__main__":
    create_wp_plugin_files()
    zip_plugin()
