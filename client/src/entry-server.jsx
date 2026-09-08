import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App.jsx';

export const render = ({ url, initialData = {} }) => {
  return renderToString(
    <App
      router={StaticRouter}
      location={url}
      initialData={initialData}
    />,
  );
};
