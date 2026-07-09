function Button({primary}){
    return(
        <button 
            style={{
                backgroundColor: primary ? "blue" : "gray",
                color: "white"
            }}
        >
            Save
        </button>
    )
}

export default Button;