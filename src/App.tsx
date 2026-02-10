import React, {ReactElement} from 'react';

function convertProps(haystack: string[], needle: string): number[] {
    return haystack
        .map((straw, i) => straw === needle ? i : null)
        .filter(i => i != null);
}

function App(props: { haystack: string[], needle: string }): ReactElement {
    const matches = convertProps(props.haystack, props.needle);
    return (
        <div>Found {matches.length}</div>
    );
}

export default App;
