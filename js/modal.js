
const modal = document.querySelector('.modal');
const modalCloseBtn = document.querySelector('.modal_close');
const btnGet = document.querySelector('#btn-get'); 


let isModalOpened = false; 



const openModal = () => {
    modal.style.display = 'flex'; 
    document.body.style.overflow = 'hidden'; // Запретить прокрутку страницы
    isModalOpened = true; 
    
    clearTimeout(modalTimerId); 
};

const closeModal = () => {
    modal.style.display = 'none'; 
    document.body.style.overflow = ''; 
};



// A. Открытие по клику на кнопку "Click me!"
btnGet.addEventListener('click', openModal);

// B. Закрытие по клику на крестик
modalCloseBtn.addEventListener('click', closeModal);

// C. Закрытие по клику на подложку (темную область)
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    
    if (e.key === 'Escape' && modal.style.display === 'flex') {
        closeModal();
    }
});




const modalTimerId = setTimeout(openModal, 40000); 


const openModalByScroll = () => {

    
    if ((window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight && !isModalOpened) {
        openModal();
       
        window.removeEventListener('scroll', openModalByScroll);
    }
};

window.addEventListener('scroll', openModalByScroll);