import React from 'react';
import ReactDOM from 'react-dom';

import App from './App';

ReactDOM.render(
    <React.StrictMode>
        {/*I know that the array is always new, but the point is to show type erasing.*/}
        <App haystack={['a', 'b']} needle={'b'}/>
    </React.StrictMode>,
    document.getElementById('root')
);