$(".swap-btn").click(
  function(){
     $(".container").toggleClass("swap");
     $(".box").toggleClass("swap")
});

$(".spin-btn").click(
    function(){
        $(".box").toggleClass("spin");
    }
);

$(".hi-btn").click(
    function(){
        // $(".hi").addClass("reveal");
        $(".hi").css("opacity" , "1");
        // $(".hi-btn").css("display" , "none");
        $(".hi-btn").hide();
    }
);

 
$( ".draggable" ).draggable({
   snap: true,
   grid: [40, 40],
   containment: '.container',
   scroll: false 
});