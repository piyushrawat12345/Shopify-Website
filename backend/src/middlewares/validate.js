// import validator from "validator";

// const validate = (fullname, email, password) => {
//   const errors = [];
//   let isError = false;
//   console.log(password,"valid");
  

//   if (!fullname.trim() || fullname.trim().length < 3) {
//     isError = true;
//     errors.push({ field: "fullname", message: "Fullname is required" });
//   }

//   if (!email || !validator.isEmail(email)) {
//     isError = true;
//     errors.push({ field: "email", message: "Please provide a valid email" });
//   }

//   if (
//     !password ||
//     !validator.isStrongPassword(password, {
//       minLength: 8,
//       minLowercase: 1,
//       minUppercase: 1,
//       minSymbols: 1,
//       minNumbers: 1,
//     })
//   ) {
//     isError = true;
//     errors.push({
//       field: "password",
//       message: "Password must be at least 8 characters",
//     });
//   }

//   return { isError, errors };
// };

// export default validate;


import validator from "validator";

const validate = (fullname, email, password) => {
  const errors = [];

  if (!fullname || fullname.trim().length < 3) {
    errors.push({
      field: "fullname",
      message: "Fullname must be at least 3 characters",
    });
  }

  if (!email || !validator.isEmail(email.trim())) {
    errors.push({
      field: "email",
      message: "Please provide a valid email",
    });
  }

  if (
    !password ||
    !validator.isStrongPassword(password, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
  ) {
    errors.push({
      field: "password",
      message:
        "Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character.",
    });
  }

  return {
    isError: errors.length > 0,
    errors,
  };
};

export default validate;
