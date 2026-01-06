jQuery(function( $ ){
  
    // open close dropdown menus on mobiles
    // you need to also add .navigation--main .sub-menu {display:none;} to the CSS
      $('#menu-main-menu > li > a').on('click',function(event){
        
        if($('button.navbar-toggle').first().css('display') == 'block'){
          if($(this).next('ul').css("display") == 'none'){
            event.preventDefault();
            // hide any open sub menus
              $('.sub-menu').hide();  
            //show menu	
            $(this).next().show(); 
            return false;
          }else if($(this).next().css("display") == 'block'){
            $(this).next().hide(); 
            return false;
          }
        }
        
    });
    
    });