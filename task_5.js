// Lab Task 5
// • Create the HTML structure:
// • Create an <img> element to display the image, initially set its style="display:none" so it’s
// hidden.
// • Create two buttons: one with the text “Show Image” and another with the text “Hide
// Image”.
// • Initially, the "Show Image" button should be visible, while the "Hide Image" button is
// hidden.
// Write the Javascript Code for:
// • When the user clicks the “Show Image” button, the image will become visible and the
// “Show Image” button will be hidden


  function showImage() {
      document.getElementById("myImage").style.display = "block";
      document.getElementById("showBtn").style.display = "none";
      document.getElementById("hideBtn").style.display = "block";
    }

    function hideImage() {
      document.getElementById("myImage").style.display = "none";
      document.getElementById("showBtn").style.display = "block";
      document.getElementById("hideBtn").style.display = "none";
    }