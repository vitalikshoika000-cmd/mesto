const profileEditButton = document.querySelector('.profile__edit-button');
const profileName = document.querySelector('.profile__name');
const profileDescription = document.querySelector('.profile__description');

const popup = document.querySelector('.popup');
const popupCloseButton = popup.querySelector('.popup__close-button');
const profileForm = popup.querySelector('.popup__form');
const nameInput = profileForm.querySelector('[name="name"]');
const descriptionInput = profileForm.querySelector('[name="description"]');

function openPopup(popupElement) {
  popupElement.classList.add('popup_opened');
}

function closePopup(popupElement) {
  popupElement.classList.remove('popup_opened');
}

function handleOpenEditPopup() {
  nameInput.value = profileName.textContent;
  descriptionInput.value = profileDescription.textContent;
  openPopup(popup);
}

function handleProfileFormSubmit(evt) {
  evt.preventDefault();
  profileName.textContent = nameInput.value;
  profileDescription.textContent = descriptionInput.value;
  closePopup(popup);
}

profileEditButton.addEventListener('click', handleOpenEditPopup);
popupCloseButton.addEventListener('click', () => {
  closePopup(popup);
});
profileForm.addEventListener('submit', handleProfileFormSubmit);
