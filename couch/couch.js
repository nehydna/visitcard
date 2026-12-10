'use strict'

function init() {
    const getClickLink = document.querySelector('.call');
    const getPopup = document.querySelector('.popup');
    const getCloseButton = document.querySelector('.close-form');
    const getForm = document.querySelector('.form');
    const message = document.querySelector('.sent--message');
    const getPhoneNumber = document.querySelector('.user-phone');

    function closePopup() {
        if (getPopup) {
            getPopup.classList.add('popup--unavailable');
        }
        if (getForm) {
            getForm.reset();
            if (message) {
                message.textContent = '';
            }
            getForm.classList.remove('form--unavailable');
        }
    }

    if (getClickLink && getPopup) {
        getClickLink.addEventListener('click', function(evt) {
            evt.preventDefault();
            getPopup.classList.toggle('popup--unavailable');
        });
    }

    document.addEventListener('keydown', function(evt) {
        if (evt.key === 'Escape' && getPopup) {
            evt.preventDefault();
            closePopup();
        }
    });

    if (getCloseButton && getPopup) {
        getCloseButton.addEventListener('click', function(evt) {
            evt.preventDefault();
            closePopup();
        });
    }

    document.addEventListener('click', function(evt) {
        if (getPopup && getClickLink && !getPopup.contains(evt.target) && !getClickLink.contains(evt.target)) {
            closePopup();
        }
    });

    if (getForm) {
        getForm.addEventListener('submit', function(evt) {
            evt.preventDefault();
            getForm.classList.add('form--unavailable');
            if (message) {
                message.textContent = 'Спасибо! Мы сейчас же перезвоним Вам на номер ' + getPhoneNumber.value;
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', init);
