const slider = document.querySelector(".slider");

const productCollection = [
  {
    productImage: "./images/cat-1.png",
    productTitle: "Apple Ipad",

  },
  {
    productImage:
      "./images/cat-2.png",
    productTitle: "Earbuds Bose",

  },
  {
    productImage: "./images/cat-3.png",
    productTitle: "Smart Watch",

  },
  {
    productImage: "./images/cat-4.png",
    productTitle: "Control Speakers",

  },
  {
    productImage: "./images/cat-5.png",
    productTitle: "Game Controller",

  },
  {
    productImage: "./images/cat-6.png",
    productTitle: "Wireless Printer",

  },
  {
    productImage: "./images/cat-7.png",
    productTitle: "Headphones",

  },
  {
    productImage: "./images/cat-8.png",
    productTitle: "Android TV",

  },
  {
    productImage: "./images/cat-9.png",
    productTitle: "Android Tablet",

  }
];

window.addEventListener("load", productSlider());

function productSlider() {
  let products = "";
  for (let product in productCollection) {
    products += `
            <div class="slider__item">
                <div class="item__content">
                    <div class="img__box">
                        <img class="image_size" src="${productCollection[product].productImage}" alt="image">
                    </div>
                    
                    <div class="slider__body">
                        <h3>${productCollection[product].productTitle}</h3>
                        
                        <a href="#">shop now</a>
                    </div>
                </div>
                
            </div>
            `;
  }
  slider.innerHTML = products;
}

const tnSlider = tns({
  container: ".slider",
  items: 5,
  loop: false,
  gutter: 15,
  slideBy: 1,
  nav: true,
  navPosition: "bottom",
  speed: 400,
  controlsContainer: "#slider-controls",
  prevButton: ".previous",
  nextButton: ".next",
  avAsThumbnails: false,
  responsive: {
    992: {
      items: 8
    },
    768: {
      items: 4
    },
    425: {
      items: 2
    },


  }
});

/*----------  Filter  ----------*/
$('#slick-buttons button').bind('click', function (e) {
  var filter = $(this).val();
  var key = "." + filter;

  $('#slick, #slick-thumbs').slick('slickUnfilter');
  $('#slick, #slick-thumbs').slick('slickFilter', key).slick('refresh');
  $('#slick, #slick-thumbs').slick('slickGoTo', 0);
  //$('#slick, #slick-thumbs').slick('resize');
  //$('#slick').slick('slickSetOption', 'asNavFor', $currentSliderNav, false);

});


/*----------  Carousel Slick ----------*/
$('#slick').slick({
  infinite: false,
  dots: false,
  arrows: false,
  fade: true,
  autoplay: false,
  swipe: false,
  touchMove: false,
  centerMode: true,
  variableWidth: false,
  slidesToShow: 1,
  slidesToScroll: 1,
  asNavFor: '#slick-thumbs'
});

$('#slick-thumbs').slick({
  infinite: false,
  dots: false,
  arrows: true,
  autoplay: false,
  slidesToShow: 6,
  slidesToScroll: 1,
  centerMode: false,
  mobileFirst: false,
  variableWidth: false,
  adaptiveHeight: false,
  asNavFor: '#slick',
  focusOnSelect: true,
  responsive: [
    {
      breakpoint: 1280,
      settings: {
        slidesToShow: 6,
        slidesToScroll: 1,

      }
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,

      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1
      }
    },

  ]
});







$('.main-content .owl-carousel').owlCarousel({
  stagePadding: 50,
  loop: false,
  margin: 10,
  nav: true,
  dots: false,
  navText: [
    '<i class="fa fa-angle-left" aria-hidden="true"></i>',
    '<i class="fa fa-angle-right" aria-hidden="true"></i>'
  ],
  navContainer: '.main-content .custom-nav',
  responsive: {
    0: {
      items: 1
    },
    768: {
      items: 1
    },
    1000: {
      items: 4
    }
  }
});

$('.main-content1 .owl-carousel').owlCarousel({
  stagePadding: 50,
  loop: false,
  margin: 10,
  nav: true,
  dots: false,
  navText: [
    '<i class="fa fa-angle-left" aria-hidden="true"></i>',
    '<i class="fa fa-angle-right" aria-hidden="true"></i>'
  ],
  navContainer: '.main-content1 .custom-nav',
  responsive: {
    0: {
      items: 1
    },
    768: {
      items: 1
    },
    1000: {
      items: 4
    }
  }
});

$('.main-content2 .owl-carousel').owlCarousel({
  stagePadding: 50,
  loop: false,
  margin: 10,
  nav: true,
  dots: false,
  navText: [
    '<i class="fa fa-angle-left" aria-hidden="true"></i>',
    '<i class="fa fa-angle-right" aria-hidden="true"></i>'
  ],
  navContainer: '.main-content2 .custom-nav',
  responsive: {
    0: {
      items: 1
    },
    768: {
      items: 3
    },
    1000: {
      items: 5
    }
  }
});


new Swiper('.card-wrapper', {
  loop: false,
  speed: 700,
  spaceBetween: 30,


  // Navigation arrows  
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    0: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    1024: {
      slidesPerView: 3
    },
  }
});



const targetDate = new Date("5000-12-31T23:59:59");
const spans = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    Object.values(spans).forEach((el) => (el.textContent = "00"));
    return;
  }

  const days = Math.floor(diff / (1000000 * 600 * 600 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  spans.days.textContent = String(days).padStart(2, "0");
  spans.hours.textContent = String(hours).padStart(2, "0");
  spans.minutes.textContent = String(minutes).padStart(2, "0");
  spans.seconds.textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();



new Swiper('.card-wrapper1', {
  loop: false,
  speed: 700,
  spaceBetween: 30,


  // Navigation arrows  
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    0: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    1024: {
      slidesPerView: 4
    },
  }
});



new Swiper('.card-wrapper2', {
  loop: false,
  speed: 700,
  spaceBetween: 30,


  // Navigation arrows  
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    0: {
      slidesPerView: 2
    },
    768: {
      slidesPerView: 4
    },
    1024: {
      slidesPerView: 7
    },
  }
});
new Swiper('.card-wrapper3', {
  loop: false,
  speed: 700,
  spaceBetween: 30,


  // Navigation arrows  
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    0: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    1024: {
      slidesPerView: 5
    },
  }
});





function formValidation(oEvent) {
  oEvent = oEvent || window.event;
  var txtField = oEvent.target || oEvent.srcElement;

  var t1ck = true;
  var msg = " ";
  if (document.getElementById("t1").value.length < 3) {
    t1ck = false;
    msg = msg + "Your name should be minimun 3 char length";
  }

  if (!document.getElementById("c1").checked) {
    t1ck = false;
    msg = msg + " You must agree to terms & conditions ";
  }



  if (t1ck) { document.getElementById("newBookTestDriveSubmitButton").disabled = false; } else { document.getElementById("newBookTestDriveSubmitButton").disabled = true; }
}



window.onload = function () {

  var btnSignUp = document.getElementById("newBookTestDriveSubmitButton");


  var t1 = document.getElementById("t1");

  var c1 = document.getElementById("c1");

  var t1ck = false;
  document.getElementById("newBookTestDriveSubmitButton").disabled = true;
  t1.onkeyup = formValidation;

  c1.onclick = formValidation;

}