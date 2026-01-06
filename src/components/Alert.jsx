// Start coding here
import checkCircle from "../assets/image/check-circle.svg";
import frown from "../assets/image/frown.svg";
import alertTriangle from "../assets/image/alert-triangle.svg";
import alertCircle from "../assets/image/alert-circle.svg";

function Alert({ type }) {
    const alertConfig = {
        success : {
            image : checkCircle,
            background : "#CEF7CD",
            color : "#444444",
            text : "This is success alert box"
        },
        error : {
            image : frown,
            background : "#F9C8C8",
            color : "#444444",
            text : "This is error alert box"
        },
        warning : {
            image : alertTriangle,
            background : "#F9D9C8",
            color : "#444444",
            text : "This is warning alert box"
        },
        info : {
            image : alertCircle,
            background : "#F9EBC8",
            color : "#444444",
            text : "This is info alert box"
        }
    }
    let configAlert = type === "success" ? alertConfig.success : type === "error" ? alertConfig.error : type === "warning" ? alertConfig.warning : alertConfig.info
    return (
        <div style={{display:"flex",flexDirection:"row",justifyContent:"start",alignItems:"center",gap:"10px",width:"300px",height:"80px",borderRadius:"4px",backgroundColor:configAlert.background,color:configAlert.color}}>
            <img src={configAlert.image} alt="alert" />
            <p>{configAlert.text}</p>
        </div>
    );
}
export default Alert;
