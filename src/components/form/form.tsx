import {
  ChangeEvent,
  ChangeEventHandler,
  FC,
  FormEvent,
  FormEventHandler,
  useRef,
  useState
} from 'react';
import { IFormProps } from './types';

import styles from './form.module.css';
import clsx from 'clsx';
import {
  Button,
  EmailInput,
  Input,
  PasswordInput
} from '@ya.praktikum/react-developer-burger-ui-components';
// Используйте для проверки формата введённого имени
import { namePattern } from '../../utils/constants';

export const Form: FC<IFormProps> = ({ setMode, className }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPass, setRepeatPass] = useState('');

  const [nameError, setNameError] = useState('');
  const handleNameBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const isValid = namePattern.test(e.target.value);

    if (!isValid) {
      setNameError('Некорректный формат имени');
    }
  };

  const [passError, setPassError] = useState('');
  const handlePassChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);

    if (value.length < 6) {
      setPassError('Некорректный пароль');
    } else {
      setPassError('');
    }
  };

  const [emailError, setEmailError] = useState('');
  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);

    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    if (!isValid) {
      setEmailError('Ой, произошла ошибка!');
    }
  };

  const [repPassError, setRepPassError] = useState('');
  const handleRepPassChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setRepeatPass(value);

    if (value.length < 6) {
      setRepPassError('Некорректный пароль');
    } else {
      setRepPassError('');
    }
  };

  const isFormValid =
    name.trim() !== '' &&
    email.trim() !== '' &&
    password.trim() !== '' &&
    repeatPass.trim() !== ''

  const [notFitPassError, setNotFitPassError] = useState('');
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== repeatPass) {
      setNotFitPassError('Пароли не совпадают');

      return;
    }

    setMode('complete');
  };

  return (
    <form
      className={clsx(styles.form, className)}
      data-testid='form'
      onSubmit={handleSubmit}
    >
      <div className={styles.icon} />
      <div className={styles.text_box}>
        <p className='text text_type_main-large'>Мы нуждаемся в вашей силе!</p>
        <p className={clsx(styles.text, 'text text_type_main-medium')}>
          Зарегистрируйтесь на нашей платформе, чтобы присоединиться к списку
          контрибьюторов
        </p>
      </div>
      <fieldset className={styles.fieldset}>
        <div className='input__container '>
          <div
            className='input pr-6 pl-6 input_type_text input_size_default'
            onClick={() => {}}
          >
            <label className='input__placeholder text noselect text_type_main-default'>
              Имя
            </label>
            <input
              className='text input__textfield text_type_main-default'
              data-testid='name-input'
              name='name'
              onBlur={handleNameBlur}
              onChange={(e) => setName(e.target.value)}
              onFocus={() => setNameError('')}
              required={true}
              type='text'
              value={name}
            />
            {nameError && <p className='input__error'>{nameError}</p>}
          </div>
        </div>
        <div className='input__container '>
          <div
            className='input pr-6 pl-6 input_type_email input_size_default'
            onClick={() => {}}
          >
            <label className='input__placeholder text noselect text_type_main-default'>
              E-mail
            </label>
            <input
              className='text input__textfield text_type_main-default'
              data-testid='email-input'
              disabled={false}
              name='email'
              onBlur={() => {}}
              onChange={handleEmailChange}
              onFocus={() => {}}
              required={true}
              type='email'
              value={email}
            />
            {emailError && <p className='input__error'>{emailError}</p>}
          </div>
        </div>
        <div className='input__container '>
          <div
            className='input pr-6 pl-6 input_type_password input_size_default'
            onClick={() => {}}
          >
            <label className='input__placeholder text noselect text_type_main-default'>
              Пароль
            </label>
            <input
              className='text input__textfield text_type_main-default'
              data-testid='password-input'
              disabled={false}
              name='password'
              onBlur={() => {}}
              onChange={handlePassChange}
              onFocus={() => {}}
              required={true}
              type='password'
              value={password}
            />
            {passError && <p className='input__error'>{passError}</p>}
            <div className='input__icon input__icon-action' onClick={() => {}}>
              <svg
                fill='#F2F2F3'
                height='24'
                viewBox='0 0 24 24'
                width='24'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path d='M12 4C14.0683 4 16.0293 4.71758 17.7366 6.04606C19.4439 7.36485 20.8976 9.29455 21.9415 11.7091C22.0195 11.8933 22.0195 12.1067 21.9415 12.2812C19.8537 17.1103 16.1366 20 12 20H11.9902C7.86341 20 4.14634 17.1103 2.05854 12.2812C1.98049 12.1067 1.98049 11.8933 2.05854 11.7091C4.14634 6.88 7.86341 4 11.9902 4H12ZM12 8.12121C9.8439 8.12121 8.09756 9.85697 8.09756 12C8.09756 14.1333 9.8439 15.8691 12 15.8691C14.1463 15.8691 15.8927 14.1333 15.8927 12C15.8927 9.85697 14.1463 8.12121 12 8.12121ZM12.0012 9.57362C13.3378 9.57362 14.4304 10.6597 14.4304 11.9979C14.4304 13.3264 13.3378 14.4124 12.0012 14.4124C10.6548 14.4124 9.56215 13.3264 9.56215 11.9979C9.56215 11.833 9.58166 11.6779 9.61093 11.5227H9.65971C10.7426 11.5227 11.6207 10.6694 11.6597 9.60272C11.767 9.58332 11.8841 9.57362 12.0012 9.57362Z' />
              </svg>
            </div>
          </div>
        </div>
        <div className='input__container '>
          <div
            className='input pr-6 pl-6 input_type_password input_size_default'
            onClick={() => {}}
          >
            <label className='input__placeholder text noselect text_type_main-default'>
              Повторите пароль
            </label>
            <input
              className='text input__textfield text_type_main-default'
              data-testid='repeat-password-input'
              disabled={false}
              name='repeatPassword'
              onBlur={() => {}}
              onChange={handleRepPassChange}
              onFocus={() => {}}
              required={true}
              type='password'
              value={repeatPass}
            />
            {repPassError && <p className='input__error'>{repPassError}</p>}
            {notFitPassError && (
              <p className='input__error'>{notFitPassError}</p>
            )}
            <div className='input__icon input__icon-action' onClick={() => {}}>
              <svg
                fill='#F2F2F3'
                height='24'
                viewBox='0 0 24 24'
                width='24'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path d='M12 4C14.0683 4 16.0293 4.71758 17.7366 6.04606C19.4439 7.36485 20.8976 9.29455 21.9415 11.7091C22.0195 11.8933 22.0195 12.1067 21.9415 12.2812C19.8537 17.1103 16.1366 20 12 20H11.9902C7.86341 20 4.14634 17.1103 2.05854 12.2812C1.98049 12.1067 1.98049 11.8933 2.05854 11.7091C4.14634 6.88 7.86341 4 11.9902 4H12ZM12 8.12121C9.8439 8.12121 8.09756 9.85697 8.09756 12C8.09756 14.1333 9.8439 15.8691 12 15.8691C14.1463 15.8691 15.8927 14.1333 15.8927 12C15.8927 9.85697 14.1463 8.12121 12 8.12121ZM12.0012 9.57362C13.3378 9.57362 14.4304 10.6597 14.4304 11.9979C14.4304 13.3264 13.3378 14.4124 12.0012 14.4124C10.6548 14.4124 9.56215 13.3264 9.56215 11.9979C9.56215 11.833 9.58166 11.6779 9.61093 11.5227H9.65971C10.7426 11.5227 11.6207 10.6694 11.6597 9.60272C11.767 9.58332 11.8841 9.57362 12.0012 9.57362Z' />
              </svg>
            </div>
          </div>
        </div>
        <button
          className='button button_type_primary button_size_medium'
          disabled={!isFormValid}
          type='submit'
        >
          Зарегистрироваться
        </button>
      </fieldset>
      <div className={styles.signin_box}>
        <p className='text text_type_main-default text_color_inactive'>
          Уже зарегистрированы?
        </p>
        <Button
          htmlType='button'
          type='secondary'
          size='medium'
          extraClass={styles.signin_btn}
        >
          Войти
        </Button>
      </div>
    </form>
  );
};
