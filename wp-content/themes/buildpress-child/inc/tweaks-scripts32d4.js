//Randomises children of element with class of .shuffled
jQuery(document).ready(function($) {   
  $('.shuffled').each(function(){
    	var cards = $(this).children(); // if you only want a specific element type or class you could use $(this).find('.card');
    	for(var i = 0; i < cards.length; i++){
        	var target = Math.floor(Math.random() * cards.length -1) + 1;
        	var target2 = Math.floor(Math.random() * cards.length -1) +1;
        	cards.eq(target).before(cards.eq(target2));
    	}
    });

// Jumbotron Touch Swipe
    $(".carousel").carousel({
        interval: false,
        pause: true
    });

    $( ".carousel .carousel-inner" ).swipe( {
    swipeLeft: function ( event, direction, distance, duration, fingerCount ) {
        this.parent( ).carousel( 'next' );
    },
    swipeRight: function ( ) {
        this.parent( ).carousel( 'prev' );
    },
    threshold: 0,
    tap: function(event, target) {
        window.location = $(this).find('.carousel-item.active a.carousel-control').attr('href');
    },
    excludedElements:"label, button, input, select, textarea, .noSwipe, .action"
    } );

    $('.carousel .carousel-inner').on('dragstart', 'a', function () {
        return false;
    });  

// New FAQs First One Checked By Default
    jQuery("input:radio[name=faq-list]:first").attr('checked', true);
});