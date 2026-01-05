function showSection(sectionId, clickedItem) {
    
    var allSections = document.getElementsByClassName('section');
    for (var i = 0; i < allSections.length; i++) {
        allSections[i].style.display = 'none';
    }
    
    document.getElementById(sectionId).style.display = 'block';

    var allMenuItems = document.getElementsByClassName('menu-item');
    for (var j = 0; j < allMenuItems.length; j++) {
        allMenuItems[j].classList.remove('active');
    }
    clickedItem.classList.add('active');
}
