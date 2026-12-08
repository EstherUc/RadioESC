
interface INavbar{
    page: string
    onPageChange: (pageSection: string) => void

}

function Navbar({ page, onPageChange }: INavbar) {

    return (
        <nav>
            <ul>
                <li
                    className={`nav-link logo ${page === "home" ? "" : ""}`}
                    onClick={() => onPageChange("home")}
                >
                    <img src="../assets/radioESC.png"></img>
                </li>
                <li
                    className={`nav-link radio-sonando`}
                >
                    {/* TODO: cuando tengamos radio sonando mostrar aquí su nombre */}
                    (nombre de la radio que suene)
                </li>
                <li
                    className={`nav-link ${page === "favorites" ? "selected" : ""}`}
                    onClick={() => onPageChange("favorites")}
                >
                    {page == "favorites" ? <img src='../assets/icons/radio-favorita.svg'></img> 
                    : <img src='../assets/icons/radio-normal.svg'></img>}
                </li>
                <li
                    className={`nav-link`}
                >
                    <img src='../assets/icons/logeado.png'></img>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar