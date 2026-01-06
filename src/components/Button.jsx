// Start coding here


function Button({ color }) {
    const buttonConfig = {
        primary : "#074EE8",
        secondary : "#07A4E8"
    }
    let configButton = color === "primaryStyle" ? buttonConfig.primary : buttonConfig.secondary
    return (
        <button style={{width:"172px",height:"50px",border:"none",borderRadius:"4px",backgroundColor:configButton}}>
            Large
        </button>
    );
}

export default Button;