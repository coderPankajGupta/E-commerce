export default function ImageValidator(e) {
  let { files } = e.target;

  if (files.length === 0) return "Pic is Mandatory";
  else if (files.length === 1) {
    let file = files[0];
    if (file.size > 1048576) return "Pic size upto 1MB";
    if (
      file.type === "image/jpeg" ||
      file.type === "application/pdf" ||
      file.type === "image/jpg" ||
      file.type === "image/png"
    )
      return "";
    else return "File formate should be .pdf, .jpeg, .png, .jpg";
  }
  else {
    let errorMessage = []
    Array.from(e.target.files).forEach((file, index) => {
      if (file.size > 1048576) errorMessage.push(`Pic ${index + 1} size upto 1MB`)
      if (
        file.type === "image/jpeg" ||
        file.type === "application/pdf" ||
        file.type === "image/jpg" ||
        file.type === "image/png"
      ); 
      else errorMessage.push(`Pic ${index + 1} formate should be .pdf, .jpeg, .png, .jpg`);
    })
    return errorMessage.length === 0 ? "" : errorMessage.toString()
  }
}
