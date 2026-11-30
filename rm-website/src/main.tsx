import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { FormspreeProvider } from '@formspree/react';
// The site's fonts, served with it (see the typography notes in App.css).
import '@fontsource-variable/merriweather';
import '@fontsource-variable/merriweather/wght-italic.css';
import '@fontsource-variable/open-sans';
import '@fontsource-variable/inconsolata';
import './index.css'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <FormspreeProvider project="mkgbwvyk">
        <App />
      </FormspreeProvider>
    </BrowserRouter>
  </StrictMode>
)
