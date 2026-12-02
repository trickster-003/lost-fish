// $(".halway-btn").click(
//     function(){
//         console.log("you clicked!")
//         $(".halway-gredient").toggleClass("showG");
//     }
// );


$(".halway-btn").click(
    function(){
        console.log("you clicked!")
        $(".halway").toggleClass("showH");
    }
);

// document buttons appearing
$(".Q").click(
    function(){
        console.log("you clicked!")
        $(".docu").addClass("show");
    }
);

$(".docu").click(
    function(){
        console.log("you clicked!")
        $(".docu").removeClass("show");
    }
);

// first 3 pulls DR Darling:

$(".interact").click(
    function(){
        console.log("you clicked!")
        $(".darling").addClass("showD");
    }
);

$(".cord").click(
    function(){
        console.log("you clicked!")
        $(".darling").removeClass("showD");
    }
);



$(".NOTICE").click(
    function(){
        console.log("you clicked!")
        $(".trench").addClass("showT");
    }
);

// $(".").click(
//     function(){
//         console.log("you clicked!")
//         $(".darling").removeClass("showD");
//     }
// );

// $(".interact").html(count);

// $(".interact").click(
//     function () {
//   // this line positively increments our count variable and outputs the value
//   $(".interact").html(++count);

//   // below we have our conditionals that execute when the count variable reaches a certain threshold. here is where we write any functions that we want to execute when the conditions are met!

//   if (count == 3) {
//     console.log("3 clicks!");
//     $(".darling").addClass("showD");
//   }

//   if (count == 6) {
//     console.log("6 clicks!");
//     $(".phrase").addClass("big");
//   }
// });