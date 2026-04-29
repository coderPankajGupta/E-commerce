import passwordValidator from 'password-validator';


var schema = new passwordValidator();
schema
  .is().min(8)                                    // Minimum length 8
  .is().max(100)                                  // Maximum length 100
  .has().uppercase()                              // Must have uppercase letters
  .has().lowercase()                              // Must have lowercase letters
  .has().digits(2)                                // Must have at least 2 digits
  .has().not().spaces()                           // Should not have spaces
  .is().not().oneOf(['Passw0rd', 'Password123']);


export default function FormValidator(e) {

  let { name, value } = e.target;

  switch (name) {
    case "name":
      if (value && value.length === 0) return "Name Field is Mendatory";
      else if (value.length < 3 || value.length > 50)
        return "Name must be 3-50 character";
      else return "";

    case "username":
      if (value && value.length === 0) return "Username Field is Mendatory";
      else if (value.length < 3 || value.length > 50)
        return "Username must be 3-50 character";
      else return "";

    case "subject":
      if (value && value.length === 0) return "Subject Field is Mendatory";
      else if (value.length < 10)
        return "Subject must be atleast 10 character";
      else return "";

    case "email":
      if (value && value.length === 0) return "Email Field is Mendatory";
      else if (value.length < 10 || value.length > 50)
        return " E-mail must be 10-50 character";
      else return "";

    case "phone":
      if (value && value.length === 0) return "Phone Field is Mendatory";
      else if (value.length < 10 || value.length > 10)
        return "Phone must be 10 character";
      else return "";

    case "password":
      if (value && value.length === 0) return "P Field is Mendatory";
      else if (!schema.validate(value))
        return "Invalid Password";
      else return "";

    case "color":
      if (value && value.length === 0) return "Color Field is Mendatory";
      else if (value.length > 10)
        return "Color must be less than 10 character";
      else return "";

    case "size":
      if (value && value.length === 0) return "Size Field is Mendatory";
      else if (value.length > 10)
        return "Size must be less than 10 character";
      else return "";

    case "basePrice":
      if (value && value.length === 0) return "Base Price Field is Mendatory";
      else if (value < 1)
        return "Base Price must be positive number";
      else return "";

    case "discount":
      if (value && value.length === 0) return "Discount Field is Mendatory";
      else if (value < 0 || value > 99)
        return "Discount should be 0-99%";
      else return "";

    case "message":
      if (value && value.length === 0) return "Message Field is Mendatory";
      else if (value.length < 50)
        return name + " must be 50 characters or more";
      else return "";

    default:
      return "";
  }

}
