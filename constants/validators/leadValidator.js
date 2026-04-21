export const validateLead = (data) => {
  if (!data.name || !data.phone) {
    return "Name and phone are required";
  }

  if (!/^[0-9]{10}$/.test(data.phone)) {
    return "Invalid phone number";
  }

  return null;
};