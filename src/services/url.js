// AUTH MODULE
export const SEND_OTP =
  process.env.REACT_APP_ACCOUNT_BASE_URL +
  "admin/auth/send-forgot-password-for-admin";
export const LOGIN =
  process.env.REACT_APP_ACCOUNT_BASE_URL + "admin/auth/admin-login";
export const RESET_PASSWORD =
  process.env.REACT_APP_ACCOUNT_BASE_URL + "admin/auth/update-password-admin";
export const GET_USER = "admin/auth/Get-admin-user";
export const GET_COUNTRIES = "Country/get-all-countries";

// STAFF MODULE
export const GET_ALL_STAFFS = "Staff/Get-all-staff-members";
export const ADD_STAFF = "Staff/Add-staff-member";
export const EDIT_STAFF = (id = "") => `Staff/Update-staff-member?id=${id}`;
export const GET_STAFF = "Staff/Get-a-staff";
export const DELETE_STAFF = (userId = "") =>
  `Staff/Delete-staff?userId=${userId}`;
export const RESEND_INVITE = (email = "") =>
  `Staff/resend-onboard-email?email=${email}`;
export const DEACTIVATE_STAFF = (userId = "") =>
  `Staff/Deactivate-staff-member?userId=${userId}`;
export const REACTIVATE_STAFF = (userId = "") =>
  `Staff/Reactivate-staff-member?userId=${userId}`;

// SETTINGS MODULE
export const GET_ALL_DEPTS = "Designation/Get-all-designations";
export const ADD_DEPT = "Designation/Add-designation";
export const DELETE_DEPT = (id = "") =>
  `Designation/Delete-designation?id=${id}`;
export const EDIT_DEPT = (id = "") => `Designation/${id}/Update-designation`;

export const GET_ROLES = "admin/auth/get-all-roles";
export const GET_ROLE = "admin/auth/get-role-by-id";
export const ADD_ROLE = "admin/permissions/assign-permissions-to-role";
export const ADD_PERMISSION = "admin/permissions/add-single-admin-permission";
export const EDIT_ROLE = "admin/permissions/update-role-permissions";
export const ALL_PERMISSIONS =
  "admin/permissions/get-all-permissions?pageSize=400&pageNum=1";
export const GET_PERMISSION = "";
export const EDIT_PERMISSION = "";
export const DELETE_PERMISSION = (PermId = "") => "";
export const DELETE_ROLE = "admin/auth/delete-role";
export const DEAC_ADMIN = (userId = "") =>
  `admin/auth/DeactivateAdminUser?userId=${userId}`;
export const DELETE_ADMIN = (userId) =>
  `admin/auth/DeleteAdminUser?userId=${userId}`;

// CLIENT MODULE
export const GET_ALL_CLIENTS = "ClientManagement/Get-all-clients";
export const GET_CLIENT_SERVICES = "ClientManagement/Get-all-services";
export const GET_ALL_LEADS = "ClientManagement/Get-all-leads";
export const GET_LEAD = "ClientManagement/Get-lead-by-id";
export const GET_LEAD_BY_RELATIONSHIP_OFFICER =
  "ClientManagement/get-lead-by-relationship-officer-id";
export const GET_CLIENT_BY_RELATIONSHIP_OFFICER =
  `ClientManagement/get-client-by-relationship-officer-id `;
export const ADD_LEAD = "ClientManagement/Create-a-lead";
export const UPDATE_LEAD = (id = "") => `ClientManagement/${id}/Update-lead`;
export const DELETE_CLIENT = (id = "") =>
  `ClientManagement/Delete-lead?id=${id}`;
export const DELETE_SERVICE = (id = "") =>
  `ClientManagement/Delete-all-services?id=${id}`;
export const DEACTIVATE_CLIENT = (id = "") =>
  `ClientManagement/Deactivate-a-client?id=${id}`;
export const REACTIVATE_CLIENT = (id = "") =>
  `ClientManagement/Reactivate-a-client?id=${id}`;
export const CREATE_FLIGHT = "ClientManagement/Create-a-flight";
export const CREATE_VISA = "ClientManagement/Create-a-visa-service";
export const CREATE_ACCOMODATION = "ClientManagement/Create-a-accommodation";
export const CREATE_PROTOCOL = "ClientManagement/Create-a-protocol-service";
export const CREATE_PACKAGE = "ClientManagement/Create-a-package-service";

export const GET_FLIGHT = "ClientManagement/Get-flight-by-id";
export const GET_VISA = "ClientManagement/Get-visa-by-id";
export const GET_ACCOMODATION = "ClientManagement/Get-accommodation-by-id";
export const GET_PROTOCOL = "ClientManagement/Get-protocol-by-id";
export const GET_PACKAGE = "ClientManagement/Get-package-by-id";

export const GET_ALL_STRATEGY = "ClientManagement/get-all-strategy-adopted";
export const GET_STRATEGY = "ClientManagement/get-strategy-adopted-by-id";
export const CREATE_STRATEGY = "ClientManagement/create-strategy-adopted";
export const UPDATE_STRATEGY = (id = "") =>
  `ClientManagement/${id}/update-strategy-adopted`;
export const DELETE_STRATEGY = "ClientManagement/delete-strategy-adopted-by-id";
export const GET_ALL_PRODUCTS = "ClientManagement/get-all-probable-product";
export const GET_PRODUCTS = "ClientManagement/get-probable-product-by-id";
export const CREATE_PRODUCTS = "ClientManagement/create-probable-product";
export const UPDATE_PRODUCTS = (id = "") =>
  `ClientManagement/${id}/update-probable-product`;
export const DELETE_PRODUCTS = "ClientManagement/delete-probable-product-by-id";

// WORKlOG MOUDLE

export const CREATE_FLIGHT_OPERATION_LOG =
  "WorkLog/Create-flight-operation-activity";
export const CREATE_VISA_OPERATION_LOG =
  "WorkLog/Create-visa-operation-activity";
export const CREATE_ACCOMODATION_OPERATION_LOG =
  "WorkLog/Create-accommodation-operation-activity";
export const CREATE_PROTOCOL_OPERATION_LOG =
  "WorkLog/Create-protocol-operation-activity";
export const CREATE_PACKAGE_OPERATION_LOG =
  "WorkLog/Create-package-operation-activity";
export const CREATE_DIGITAL_MARKETER_ACTIVITY =
  "WorkLog/Create-digital-marketer-activity";
export const CREATE_FINANCE_ACTIVITY = "WorkLog/Create-finance-activity";
export const CREATE_SALES_ACTIVITY = "WorkLog/Create-sales-activity";

export const GET_ALL_WORKLOGS = `WorkLog/get-all-operation-activity`;
export const GET_DIGITAL_MARKET_LOGS = `WorkLog/get-digital-marketer-activity-by-status`;
export const GET_DIGITAL_MARKET_LOG = (id) =>
  `WorkLog/get-digital-marketer-activity/${id}`;
export const GET_OPERATION_ACTIVITIES_BY_RELATIONSHIP_OFFICER =
  "WorkLog/get-operation-activity-by-officer-id";
export const GET_DIGITAL_ACTIVITIES_BY_RELATIONSHIP_OFFICER =
  "WorkLog/get-digital-marketer-activity-by-officer-id";
export const GET_FINANCE_ACTIVITIES_BY_RELATIONSHIP_OFFICER =
  "WorkLog/get-finance-activity-by-officer-id";
export const GET_SALES_ACTIVITIES_BY_RELATIONSHIP_OFFICER =
  "WorkLog/get-sale-activity-by-officer-id";
export const GET_FINANCE_LOGS = `WorkLog/Get-finance-activity-by-status`;
export const GET_FINANCE_LOG = `WorkLog/get-finance-activity`;
export const GET_SALES_LOGS = `WorkLog/get-sales-activity-by-status`;
export const GET_SALES_LOG = `WorkLog/get-sale-activity`;
export const GET_FLIGHT_LOG = "WorkLog/get-flight-operation-activity";
export const GET_VISA_LOG = `WorkLog/get-visa-operation-activity`;
export const GET_ACCOMODATION_LOG =
  "WorkLog/get-accommodation-operation-activity";
export const GET_PROTOCOL_LOG = "WorkLog/get-protocol-operation-activity";
export const GET_PACKAGE_LOG = "WorkLog/get-package-operation-activity";
export const DELETE_WORKLOG = (id = "") =>
  `WorkLog/delete-all-operation-activities?id=${id}`;
export const DELETE_OPERATION_LOG = (id = "") =>
  `WorkLog/delete-operation-activity/${id}`;
export const DELETE_DIGITAL_MARKETER_LOG = (id = "") =>
  `WorkLog/Delete-digital-marketer-activity/${id}`;
export const DELETE_FINANCE_LOG = (id = "") =>
  `WorkLog/Delete-finance-activity/${id}`;
export const DELETE_SALES_LOG = (id = "") =>
  `WorkLog/Delete-sale-activity/${id}`;
export const UPDATE_WORKLOG_STATUS = `WorkLog/update-operations-status`;
export const UPDATE_WORKLOG_OFFICER = `WorkLog/update-all-Operations`;
export const UPDATE_DIGITAL_MARKETER_STATUS = `WorkLog/update-digital-marketer-activity`;
export const UPDATE_DIGITAL_MARKETER_OFFICER = `WorkLog/assign-digital-marketer`;
export const UPDATE_FINANCE_STATUS = `WorkLog/update-finance-activity`;
export const UPDATE_FINANCE_OFFICER = `WorkLog/assign-finance-officer`;
export const UPDATE_SALES_STATUS = `WorkLog/update-sales-activity`;
export const UPDATE_SALES_OFFICER = `WorkLog/assign-sales-officer`;

// ACCOUNT MOUDULE

export const CREATE_ACCOUNT = "AccountManagement/create-revenue-tracker";
export const GET_ALL_ACCOUNTS = `AccountManagement/get-all-revenue-tracker`;
export const GET_ACCOUNT = `AccountManagement/get-revenue-tracker`;
export const UPDATE_ACCOUNT = (id = "") =>
  `AccountManagement/update-revenue-tracker?id=${id}`;
export const DELETE_ACCOUNT = (id = "") =>
  `AccountManagement/delete-revenue-tracker?id=${id}`;
export const GET_BANKS = `Bank/get-all-banks`;

// DASHBOARD MODULE

export const GET_ACTIVE_LEADS = "ClientManagement/get-all-active-leads";
export const GET_TOTAL_CLIENTS =
  "ClientManagement/get-total-clients-percentage";
export const GET_STAFF_DAILYPERFORMANCE =
  "WorkLog/get-daily-tasklog-completion";
export const GET_STAFF_WEEKLYPERFORMANCE =
  "WorkLog/get-weekly-tasklog-completion";
export const GET_STAFF_MONTHLYPERFORMANCE =
  "WorkLog/get-monthly-tasklog-completion";
export const GET_REVENUE_OVERVIEW = "";
export const GET_NOTIFICATIONS = "WorkLog/get-all-notifications";
export const GET_TOTAL_TRANSACTION_VOLUME_PERCENTAGE =
  "AccountManagement/total-transaction-volume-percentage";
export const GET_WEEKLY_REVENUE = "AccountManagement/weekly-revenue-overview";
export const GET_MONTHLY_REVENUE = "AccountManagement/monthly-revenue-overview";
export const GET_YEARLY_REVENUE = "AccountManagement/monthly-revenue-overview";
export const GET_WEEKLY_CLIENTS = "ClientManagement/weekly-leads-overview";
export const GET_MONTHLY_CLIENTS = "ClientManagement/monthly-leads-overview";
export const GET_YEARLY_CLIENTS = "AccountManagement/weekly-revenue-overview";
export const GET_WEEKLY_WORKLOG_COUNTS = "WorkLog/get-weekly-worklog";
export const GET_MONTHLY_WORKLOG_COUNTS = "WorkLog/get-monthly-worklog";
export const GET_YEARLY_TRANSACTIONS =
  "AccountManagement/weekly-revenue-overview";

export const GET_TOTAL_WEEKLY_WORKLOG_STATUS =
  "WorkLog/get-weekly-worklogs-by-status-count";
export const GET_TOTAL_WORKLOG = "WorkLog/get-total-worklog-percentage";

// HEADER

export const ALL_LOGGED_IN_USERS = "";
