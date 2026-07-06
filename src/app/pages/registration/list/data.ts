export interface Registration {
  id: string;
  companyName: string;
  companyAddress: string;
  contactNumber: string;
  ownerName: string;
  ownerContactNumber: string;
  ownerEmail: string;
  country: string;
  state: string;
  district: string;
  taluka: string;
  registrationDate: string;
  expiryDate: string;
  businessType: string;
  employeeSize: string;
  companyEmail: string;
}

export const initialRegistrations: Registration[] = [
  {
    id: "reg-1",
    companyName: "Amaar Industries Pvt Ltd",
    companyAddress: "Plot 12, MIDC, Hinjewadi Phase 2",
    contactNumber: "9876543210",
    ownerName: "Rajesh Kumar",
    ownerContactNumber: "9123456780",
    ownerEmail: "rajesh@amaarindustries.com",
    country: "India",
    state: "Maharashtra",
    district: "Pune",
    taluka: "Haveli",
    registrationDate: "2025-01-15",
    expiryDate: "2026-01-14",
    businessType: "Manufacturing",
    employeeSize: "51-100 Employees",
    companyEmail: "admin@amaarindustries.com",
  },
  {
    id: "reg-2",
    companyName: "Bright Retail Hub",
    companyAddress: "Shop 45, CG Road, Navrangpura",
    contactNumber: "9988776655",
    ownerName: "Priya Shah",
    ownerContactNumber: "9012345678",
    ownerEmail: "priya@brightretail.com",
    country: "India",
    state: "Gujarat",
    district: "Ahmedabad",
    taluka: "Daskroi",
    registrationDate: "2025-03-20",
    expiryDate: "2026-03-19",
    businessType: "Retail",
    employeeSize: "11-50 Employees",
    companyEmail: "info@brightretail.com",
  },
  {
    id: "reg-3",
    companyName: "Nova Tech Solutions",
    companyAddress: "5th Floor, Tech Park, Whitefield",
    contactNumber: "9765432109",
    ownerName: "Arun Menon",
    ownerContactNumber: "9887766554",
    ownerEmail: "arun@novatech.com",
    country: "India",
    state: "Karnataka",
    district: "Bengaluru",
    taluka: "Bangalore East",
    registrationDate: "2025-06-01",
    expiryDate: "2026-05-31",
    businessType: "Technology",
    employeeSize: "101-500 Employees",
    companyEmail: "contact@novatech.com",
  },
  {
    id: "reg-4",
    companyName: "Green Valley Farms",
    companyAddress: "Village Road, Anand District",
    contactNumber: "9654321098",
    ownerName: "Suresh Patel",
    ownerContactNumber: "9543210987",
    ownerEmail: "suresh@greenvalley.com",
    country: "India",
    state: "Gujarat",
    district: "Anand",
    taluka: "Anand",
    registrationDate: "2024-11-10",
    expiryDate: "2025-11-09",
    businessType: "Agriculture",
    employeeSize: "1-10 Employees",
    companyEmail: "farm@greenvalley.com",
  },
];
