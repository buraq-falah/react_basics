import React from 'react'
import classes from './Modal.module.css'
import { useNavigate } from 'react-router-dom';
const Modal = ({children}) => {
  const navigate = useNavigate();
  function hideTheModal(){
    navigate(-1);
  }
  return (
    <>
    <div className={classes.backdrop} onClick={hideTheModal}></div>
    <dialog open className={classes.modal}>
        {children}
    </dialog>
    </>
  )
}

export default Modal