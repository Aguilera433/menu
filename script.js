        let menuToggle = document.querySelector('.menuToggle');
        let navigation = document.querySelector('.navigation');
        let listItems = document.querySelectorAll('.list');
        
        menuToggle.onclick = function() {
            navigation.classList.toggle('open');
        }
        
        listItems.forEach(item => {
            item.addEventListener('click', function() {
                listItems.forEach(i => i.classList.remove('active'));
                this.classList.add('active');
            });
        });
