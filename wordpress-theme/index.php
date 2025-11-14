<?php get_header(); ?>
<div class="container">
  <h1>Entre Linhas e Silêncios</h1>
  <?php if(have_posts()): while(have_posts()): the_post(); ?>
    <article><?php the_title('<h2>','</h2>'); the_content(); ?></article>
  <?php endwhile; endif; ?>
</div>
<?php get_footer(); ?>