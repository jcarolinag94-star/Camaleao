<?php
function el_register_nav(){ register_nav_menu('primary','Primary Menu'); }
add_action('after_setup_theme','el_register_nav');
