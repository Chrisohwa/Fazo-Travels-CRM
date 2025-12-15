import * as Yup from "yup";

export const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/;

export const accValues = {
  name: "",
  organizationName: "",
  password: "",
  confirmPassword: "",
  isAdmin: true,
};

export const createPassValues = {
  email: "",
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export const passValues = {
  email: "",
  defaultPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export const loginValues = {
  email: "",
  password: "",
};

export const leadValues = {
  relationshipOfficer: "",
  clientName: "",
  clientEmail: "",
  clientNumber: "",
  probableProduct: "",
  source: "",
  strategyAdopted: "",
  type: 1,
  capacity: "",
  svc: null,
  onboardingStatus: "",
  discussed: "",
};

export const serviceProtocolValues = {
  airline: "",
  dateOfFlight: new Date(),
  timeOfFlight: "",
};

export const serviceAccomdationValues = {
  intendedCountryOfDestination: "",
  checkInDate: new Date(),
  checkOutDate: new Date(),
  budget: "",
  numberOfOccupants: "",
};

export const servicePackageValues = {
  socialMediaContact: "",
  requiredService: "",
  durationOfService: new Date(),
};

export const productValues = {
  product: "",
  description: "",
};

export const strategyValues = {
  strategy: "",
  description: "",
  target:"",
};

export const serviceFlightValues = {
  operationOfficer: "",
  airline: "",
  beneficiary: "",
  route: "",
  clientEmail: "",
  clientPhoneNumber: "",
  travelDate: new Date(),
  setReminderNotification: true,
  reminderDate: new Date(),
  returnDate: new Date(),
  ticketNumber: "",
  cost: "",
  amount: "",
  business: "",
  margin: "",
  svc: "",
  invoiceStatus: "",
  remarks: "",
  flightNumber: "",
};

export const serviceVisaValues = {
  intendedDurationOfStay: "",
  intendedCountryOfDestination: "",
  purposeOfTraveling: "",
  employmentStatus: "",
  priorTravelExperience: "",
  haveYouPreviouslyBeenDenied: "",
  invoiceAttachment: {
    documentName: "",
    documentExtension: "",
    base64Content: "",
    uploadedBy: "",
  },
};

export const flightValues = {
  clientName: "",
  beneficiaryName: "",
  beneficiaryPhoneNumber: "",
  date: null,
  flightNumber: "",
  airline: "",
  route: "",
  travelDate: null,
  setReminderNotification: false,
  reminderDate: null,
  returnDate: null,
  bookingReference: "",
  cost: "",
  amount: "",
  business: "",
  margin: "",
  invoiceStatus: "",
  remarks: "",
  staffName: "",
  // status: 1,
};

export const visaValues = {
  staffName: "",
  clientName: "",
  source: "",
  beneficiaryName: "",
  beneficiaryNumber: "",
  intendedCountryOfDestination: "",
  intendedDurationOfStay: "",
  purposeOfTraveling: "",
  turnaroundTime: "",
  employmentStatus: "",
  priorTravelExperience: "",
  statusOfExecution: "",
  haveYouPreviouslyBeenDenied: "",
  invoice: "",
  status: 1,
};

export const accommodationValues = {
  clientName: "",
  groupAccomodation: false,
  individualAccomodation: false,
  numberOfOccupants: "",
  beneficiaryName: "",
  beneficiaryPhoneNumber: "",
  email: "",
  intendedCountryOfDestination: "",
  intendedCityAndState: "",
  checkInDate: "",
  checkOutDate: "",
  budget: "",
  status: 1,
};

export const protocolValues = {
  clientName: "",
  beneficiaryName: "",
  beneficiaryPhoneNumber: "",
  email: "",
  destination: "",
  airline: "",
  dateOfFlight: "",
  timeOfFlight: "",
  setReminderNotification: true,
  reminderDate: new Date(),
  status: 1,
};

export const otherPackagesValues = {
  clientName: "",
  beneficiaryName: "",
  beneficiaryPhoneNumber: "",
  email: "",
  socialMediaContact: "",
  requiredService: "",
  durationOfService: "",
  status: 1,
};

export const digitalMarketerInputActivityValues = {
  staffName: "",
  numberOfPostsPerDay: "",
  postWasAbout: "",
  onWhatPlatform: "",
  calendarForWeekCreated: "",
  reviewed: "",
  reviewedByWhom: "",
  challengesEncountered: "",
  reasonForChallenges: "",
  initiatives: "",
};
export const financialInputActivityValues = {
  staffName: "",
  tasksAchievedForTheDay: "",
  challengesEncountered: "",
  reasonsForChallenges: "",
  tasksYetToBeAchieved: "",
  reviewed: "",
  reviewedByWhom: "",
  monthlyPLCreated: "",
  reportsOnChargesCreated: "",
  status: 1,
};

export const salesActivityInputValues = {
  staffName: "",
  product: "",
  source: "",
  strategyAdopted: "",
  companyIndividualId: "",
  // onboardingStatus: "",
  capacity: "",
  variance: "",
  reasonForVariance: "",
  discussed: "",
};

export const accountValues = {
  streams: "",
  company: "",
  relationshipOfficer: "",
  transactionAmount: "",
  amountRemitted: "",
  revenueCommision: "",
  revenueAfterTax: "",
  bank: "",
  operationOfficer: "",
};

export const accountValidationSchema = Yup.object().shape({
  // date: Yup.string().required("Date is required"),
  // streams: Yup.object()
  //   .shape({
  //     value: Yup.number().required(),
  //     label: Yup.string().required(),
  //   })
  //   .required("Stream is required"),
  // company: Yup.string().required("Company is required"),
  // relationshipOfficer: Yup.string().required(
  //   "Relationship Officer is required"
  // ),
  transactionAmount: Yup.string()
    .matches(/^[\d,]+$/, "Transaction Amount must be a number")
    .required("Transaction Amount is required"),
  amountRemitted: Yup.string()
    .matches(/^[\d,]+$/, "Amount Remitted must be a number")
    .required("Amount Remitted is required"),
  revenueCommision: Yup.string()
    .matches(/^[\d,]+$/, "Revenue Commission must be a number")
    .required("Revenue Commission is required"),
  revenueAfterTax: Yup.string()
    .matches(/^[\d,]+$/, "Revenue After Tax must be a number")
    .required("Revenue After Tax is required"),
  // bank: Yup.object()
  //   .shape({
  //     value: Yup.number().required(),
  //     label: Yup.string().required(),
  //   })
  //   .required("Bank is required"),
  // operationOfficer: Yup.string().required("Operation Officer is required"),
});

export const validateAaccSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  organizationName: Yup.string().required("Organization Name is required"),
  password: Yup.string()
    .required("Password is required")
    .matches(
      passwordRegex,
      "Minimum of 8 characters, and must contain at least one uppercase, one lowercase and one number"
    ),
  confirmPassword: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("password")], "Passwords do not match"),
});

export const validateCreatePassSchema = Yup.object().shape({
  email: Yup.string().email("Email is required"),
  currentPassword: Yup.string().required("Default Password is required"),
  newPassword: Yup.string()
    .required("Password is required")
    .matches(
      passwordRegex,
      "Minimum of 8 characters, and must contain at least one uppercase, one lowercase and one number"
    ),
  confirmPassword: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("newPassword")], "Passwords do not match"),
});

export const validatePassSchema = Yup.object().shape({
  defaultPassword: Yup.string().required("Default Password is required"),
  newPassword: Yup.string()
    .required("Password is required")
    .matches(
      passwordRegex,
      "Minimum of 8 characters, and must contain at least one uppercase, one lowercase and one number"
    ),
  confirmPassword: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("newPassword")], "Passwords do not match"),
});

export const validateLoginSchema = Yup.object().shape({
  email: Yup.string().email("Email is required"),
  password: Yup.string()
    .required("Password is required")
    .matches(
      passwordRegex,
      "Minimum of 8 characters, and must contain at least one uppercase, one lowercase and one number"
    ),
});
const PhoneRegex = /^\d{10,15}$/;
export const validLeadSchema = Yup.object().shape({
  clientEmail: Yup.string().email("Client's email is required"),
  clientName: Yup.string().required("Client's name is required"),
  clientNumber: Yup.string()
    .matches(
      /^\d{10,13}$/,
      'Phone number should be in this format "23491XXXXXXXX"'
    )
    .required("Phone number is required"),
  capacity: Yup.string().required("Client's name is required"),
});

export const serviceFlightValidationSchema = Yup.object({
  airline: Yup.string().required("Airline is required"),
  cost: Yup.string().required("Cost is required"),
  clientPhoneNumber: Yup.string()
    .required("Phone number is required")
    .matches(/^\d{11}$/, "Phone number must be exactly 11 digits"),
});

export const serviceProtocolValidationSchema = Yup.object({
  airline: Yup.string().required("Airline is required"),
});

export const serviceAccomodationValidationSchema = Yup.object({
  intendedCountryOfDestination: Yup.object().required("Country is required"),
  numberOfOccupants: Yup.string().required("Number of Occupants is required"),
});

export const servicePackageValidationSchema = Yup.object({
  requiredService: Yup.string().required("Service is required"),
});

export const productValidationSchema = Yup.object({
  product: Yup.string().required("Product name is required"),
  description: Yup.string()
    .max(40, "Description must not exceed 50 characters")
    .required("Description is required"),
});

export const strategyValidationSchema = Yup.object({
  strategy: Yup.string().required("Strategy name is required"),
  target: Yup.string().required('Target is required'),
  description: Yup.string()
    .max(40, "Description must not exceed 50 characters")
    .required("Description is required"),
});

export const serviceVisaValidationSchema = Yup.object({
  intendedCountryOfDestination: Yup.object().required("Country is required"),
  intendedDurationOfStay: Yup.string().required("Duration is required"),
});

export const flightValidationSchema = Yup.object().shape({
  clientName: Yup.object({
    label: Yup.string().required("Client Name label is required"),
    value: Yup.string().required("Client Name is required"),
  }).required("Client Name is required"),
  // beneficiary: Yup.string().required("Beneficiary is required"),
  beneficiaryPhoneNumber: Yup.string()
    .matches(
      /^\d{10,13}$/,
      'Phone number should be in this format "23491XXXXXXXX"'
    )
    .required("Phone number is required"),
  // date: Yup.date().required("Date is required"),
  flightNumber: Yup.string()
  .required('Flight number is required')
  .matches(
    /^(?:[A-Za-z]{2}|[A-Za-z]\d|\d[A-Za-z])[0-9]{1,4}$/,
    'Invalid flight number format'
  )
  .max(6, 'Flight number cannot exceed 6 characters')
  .trim()
  .uppercase(),
  // airline: Yup.string().required("Airline is required"),
  // route: Yup.string().required("Route is required"),
  // travelDate: Yup.date().required("Travel Date is required"),
  // setReminderNotification: Yup.boolean(),
  // reminderDate: Yup.date().when("setReminderNotification", {
  //   is: true,
  //   then: Yup.date().required("Reminder Date is required"),
  // }),
  // returnDate: Yup.date().nullable(),
  // bookingReference: Yup.string(),
  // cost: Yup.string()
  //   .matches(/^[0-9,]+$/, "Cost must be a valid number")
  //   .required("Cost is required"),
  // amount: Yup.string()
  //   .matches(/^[0-9,]+$/, "Amount must be a valid number")
  //   .required("Amount is required"),
  // business: Yup.string(),
  // margin: Yup.string()
  //   .matches(/^[0-9,]+$/, "Margin must be a valid number")
  //   .required("Margin is required"),
  // invoiceStatus: Yup.string().required("Invoice Status is required"),
  // remarks: Yup.string().nullable(),
});

export const visaValidationSchema = Yup.object().shape({
  // staffName: Yup.string().required("Staff Name is required"),
  clientName: Yup.object({
    label: Yup.string().required("Client Name label is required"),
    value: Yup.string().required("Client Name is required"),
  }).required("Client Name is required"),
  // source: Yup.string().required("Source is required"),
  // beneficiaryName: Yup.string().required("Beneficiary Name is required"),
  beneficiaryNumber: Yup.string()
    .matches(
      /^\d{10,13}$/,
      'Phone number should be in this format "23491XXXXXXXX"'
    )
    .required("Phone number is required"),
  // intendedCountryOfDestination: Yup.string().required(
  //   "Country of Destination is required"
  // ),
  // intendedDurationOfStay: Yup.string()
  //   .matches(/^\d+$/, "Duration must be numeric")
  //   .required("Intended Duration of Stay is required"),
  // purposeOfTraveling: Yup.string().required("Purpose of Traveling is required"),
  // turnaroundTime: Yup.string().required("Turnaround Time is required"),
  // employmentStatus: Yup.string().required("Employment Status is required"),
  // priorTravelExperience: Yup.string()
  //   .oneOf(["Yes", "No"], "Invalid selection")
  //   .required("This field is required"),
  // statusOfExecutionStage: Yup.string().required(
  //   "Execution Stage Status is required"
  // ),
  // haveYouPreviouslyBeenDenied: Yup.string()
  //   .oneOf(["Yes", "No"], "Invalid selection")
  //   .required("This field is required"),
  // invoice: Yup.string()
  //   .matches(/^[0-9,]+$/, "Invoice amount must be a valid number")
  //   .required("Invoice is required"),
});

export const accommodationValidationSchema = Yup.object().shape({
  clientName: Yup.object({
    label: Yup.string().required("Client Name label is required"),
    value: Yup.string().required("Client Name is required"),
  }).required("Client Name is required"),
  // accomodationType: Yup.string()
  //   .oneOf(["Group", "Individual"], "Invalid selection")
  //   .required("Accommodation Type is required"),
  // numberOfOccupants: Yup.string()
  //   .matches(/^\d+$/, "Number of Occupants must be numeric")
  //   .required("Number of Occupants is required"),
  // beneficiaryName: Yup.string().required("Beneficiary Name is required"),
  beneficiaryPhoneNumber: Yup.string()
    .matches(
      /^\d{10,13}$/,
      'Phone number should be in this format "23491XXXXXXXX"'
    )
    .required("Phone number is required"),
  // email: Yup.string()
  //   .email("Invalid email format")
  //   .required("Email is required"),
  // intendedCountryOfDestination: Yup.string().required(
  //   "Intended Country of Destination is required"
  // ),
  // intendedCityAndState: Yup.string().required(
  //   "Intended City and State is required"
  // ),
  // checkInDate: Yup.date().required("Check-in Date is required"),
  // checkOutDate: Yup.date().nullable(),
  // budget: Yup.string()
  //   .matches(/^[0-9,]+$/, "Budget must be a valid number")
  //   .required("Budget is required"),
});

export const protocolValidationSchema = Yup.object().shape({
  clientName: Yup.object({
    label: Yup.string().required("Client Name label is required"),
    value: Yup.string().required("Client Name is required"),
  }).required("Client Name is required"),
  // beneficiaryName: Yup.string().required("Beneficiary Name is required"),
  beneficiaryPhoneNumber: Yup.string()
    .matches(
      /^\d{10,13}$/,
      'Phone number should be in this format "23491XXXXXXXX"'
    )
    .required("Phone number is required"),
  // email: Yup.string()
  //   .email("Invalid email format")
  //   .required("Email is required"),
  // destination: Yup.string().required("Destination is required"),
  // airline: Yup.string().required("Airline is required"),
  // dateOfFlight: Yup.date().required("Date of Flight is required"),
  // timeOfFlight: Yup.string()
  //   .matches(/^([01]\d|2[0-3]):([0-5]\d)$/, "Invalid time format (HH:mm)")
  //   .required("Time of Flight is required"),
  // setReminderNotification: Yup.boolean(),
  // reminderDate: Yup.date().when("setReminderNotification", {
  //   is: true,
  //   then: Yup.date().required("Reminder Date is required"),
  // }),
});

export const otherPackagesValidationSchema = Yup.object().shape({
  clientName: Yup.object({
    label: Yup.string().required("Client Name label is required"),
    value: Yup.string().required("Client Name is required"),
  }).required("Client Name is required"),
  // beneficiaryName: Yup.string().required("Beneficiary Name is required"),
  beneficiaryPhoneNumber: Yup.string()
    .matches(
      /^\d{10,13}$/,
      'Phone number should be in this format "23491XXXXXXXX"'
    )
    .required("Phone number is required"),
  // email: Yup.string()
  //   .email("Invalid email format")
  //   .required("Email is required"),
  // socialMediaContact: Yup.string().required("Social Media Contact is required"),
  // requiredService: Yup.string().required("Required Service is required"),
  // durationOfService: Yup.string()
  //   .matches(/^\d+$/, "Duration must be numeric")
  //   .required("Duration of Service is required"),
});

export const digitalMarketerValidationSchema = Yup.object().shape({
  // staffName: Yup.string().required("Staff name is required"),
  // numberOfPostsPerDay: Yup.number()
  //   .typeError("Must be a number")
  //   .min(1, "At least 1 post per day required")
  //   .required("Number of posts per day is required"),
  // // postWasAbout: Yup.string().required("Post description is required"),
  // // onWhatPlatform: Yup.string().required("Platform is required"),
  // // calendarForTheWeekCreated: Yup.boolean().required("Select Yes or No"),
  // reviewed: Yup.string()
  //   .required("Review status is required")
  //   .test("is-yes-or-no", "Review status must be 'yes' or 'no'", (value) => {
  //     return value && ["yes", "no"].includes(value.toLowerCase());
  //   }),
  // reviewedByWhom: Yup.string().when("reviewed", {
  //   is: true,
  //   then: (schema) => schema.required("Reviewer name is required"),
  //   otherwise: (schema) => schema.notRequired(),
  // }),
  // challengesEncountered: Yup.string().required("This field is required"),
  // reasonForChallenge: Yup.string().when("challengesEncountered", {
  //   is: (value) => value && value.length > 0,
  //   then: (schema) => schema.required("Reason for challenge is required"),
  //   otherwise: (schema) => schema.notRequired(),
  // }),
  // initiatives: Yup.string().required("Initiatives are required"),
});

export const financialInputActivityValidationSchema = Yup.object().shape({
  // staffName: Yup.string().trim().required("Staff Name is required"),
  // tasksAchievedForTheDay: Yup.string()
  //   .trim()
  //   .required("Tasks Achieved for the Day is required"),
  // challengesEncountered: Yup.string().trim().nullable(),
  // reasonForChallenge: Yup.string()
  //   .trim()
  //   .when("challengesEncountered", {
  //     is: (value) => value && value.length > 0,
  //     then: (schema) => schema.required("Reason for Challenge is required"),
  //     otherwise: (schema) => schema.nullable(),
  //   }),
  // tasksYetToBeAchieved: Yup.string().trim().nullable(),
  // reviewed: Yup.string()
  //   .required("Review status is required")
  //   .test("is-yes-or-no", "Review status must be 'yes' or 'no'", (value) => {
  //     return value && ["yes", "no"].includes(value.toLowerCase());
  //   }),
  // reviewedByWhom: Yup.string()
  //   .trim()
  //   .when("reviewed", {
  //     is: "Yes",
  //     then: (schema) => schema.required("Reviewed By Whom is required"),
  //     otherwise: (schema) => schema.nullable(),
  //   }),
  // monthlyPLCreated: Yup.string()
  //   .oneOf(["Yes", "No"], "Invalid selection")
  //   .required("Monthly P&L Created is required"),
  // reportsOnChargesCreated: Yup.string()
  //   .oneOf(["Yes", "No"], "Invalid selection")
  //   .required("Reports on Charges Created is required"),
});

export const salesActivityInputValidationSchema = Yup.object().shape({
  // staffName: Yup.string().trim().required("Staff Name is required"),
  // product: Yup.string().trim().required("Product is required"),
  // source: Yup.string().trim().required("Source is required"),
  // strategyAdopted: Yup.string().trim().required("Strategy Adopted is required"),
  // companyIndividual: Yup.string()
  //   .oneOf(["Company", "Individual"], "Invalid selection")
  //   .required("Company/Individual selection is required"),
  // onboardingStatus: Yup.string()
  //   .oneOf(["Onboarded", "Pending", "Rejected"], "Invalid selection")
  //   .required("Onboarding Status is required"),
  // capacityOfCompany: Yup.string().trim().nullable(),
  // variance: Yup.string().trim().nullable(),
  // reasonForVariance: Yup.string()
  //   .trim()
  //   .when("variance", {
  //     is: (value) => value && value.length > 0,
  //     then: (schema) => schema.required("Reason for Variance is required"),
  //     otherwise: (schema) => schema.nullable(),
  //   }),
  // discussed: Yup.string()
  //   .oneOf(["Yes", "No"], "Invalid selection")
  //   .required("Discussed status is required"),
});
