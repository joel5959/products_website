export default function Header( {title} ) {
    return(
        <header className="header">
            {/* Use props to display dynamic title */}
            <h2>{title}</h2>
        </header>
    );

}
