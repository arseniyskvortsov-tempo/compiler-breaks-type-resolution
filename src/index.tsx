import React from 'react';
import {createRoot} from 'react-dom/client';

import App from './App';

const root = document.getElementById('root');
if (root === null) throw new Error("No root!");
createRoot(root)
    .render(
        <React.StrictMode>
            {/*I know that the array is always new, but the point is to show type erasing.*/}
            <App haystack={['a', 'b']} needle={'b'}/>
        </React.StrictMode>
    );
