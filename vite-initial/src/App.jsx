import logo from './assets/react.svg';
import { createElement } from 'react';
import './App.css';
export const App = () => {

    // Императивный стиль
    const currentYear = new Date().getFullYear();

    // Декларативный стиль
    return createElement(
        'div',
        { className: 'App' },
        createElement(
            'header',
            { className: 'App-header' },
            createElement(
                'img',
                {
                    src: logo,
                    className: 'App-logo',
                    alt: 'Logo'
                }
            ),
            createElement(
                'p',
                null,
                'edit',
                createElement('code', null, 'src/App.js'),
                ' and save to reload.'
            ),
            createElement(
                'a',
                {
                    className: 'App-link',
                    href: 'https://reactjs.org',
                    target: '_blank',
                    rel: 'noopener noreferrer'
                },
                'Learn React'
            ),
            createElement(
                'div',
                null,
                currentYear
            )
        )
    );
};
