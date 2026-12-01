const TAGS = {
    body: 'p',
    h1: 'h1',
    h2: 'h2'
}


export const Typography = ({ variant, children }) => {
    const Component = TAGS[variant] || TAGS.body

    return (
        <Component >
            {children}
        </Component>
    )
}