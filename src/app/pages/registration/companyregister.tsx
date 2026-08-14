import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PencilIcon,
  TrashIcon,
  EllipsisHorizontalIcon,
} from "@heroicons/react/24/outline";
import { Table, THead, TBody, Tr, Th, Td } from "@/components/ui/Table";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { Fragment } from "react";

// ─── STATIC MOCK DATA ──────────────────────────────────────────────────────

const STATIC_COMPANIES = [
  {
    id: 1,
    companyName: "AutoTech Solutions",
    companyAddress: "123, MG Road, Mumbai",
    pincode: "400001",
    contact: "9876543210",
    email: "info@autotech.com",
    registration: "12-08-2026",
    expiry: "11-08-2027",
  },
  {
    id: 2,
    companyName: "Speed Motors Pvt Ltd",
    companyAddress: "456, Nehru Nagar, Pune",
    pincode: "411001",
    contact: "8765432109",
    email: "contact@speedmotors.com",
    registration: "15-07-2026",
    expiry: "14-07-2027",
  },
  {
    id: 3,
    companyName: "Elite Auto Services",
    companyAddress: "789, BTM Layout, Bangalore",
    pincode: "560001",
    contact: "7654321098",
    email: "support@eliteauto.com",
    registration: "20-06-2026",
    expiry: "19-06-2027",
  },
];

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────

export default function CompanyRegister() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [search, setSearch] = useState("");

//   const handleRefresh = () => {
//     console.log("Refreshing data...");
//   };

  const handleEdit = (item: any) => {
    navigate("/registration/addcompany", { state: { editData: item } });
  };

  const handleDelete = (id: number) => {
    console.log(`Deleting company ${id}`);
  };

  const handleAddNew = () => {
    navigate("/registration/addcompany");
  };

  // Filter and Pagination Logic
  const filteredData = STATIC_COMPANIES.filter((item) => {
    const searchLower = search.toLowerCase();
    return (
      item.companyName.toLowerCase().includes(searchLower) ||
      item.email.toLowerCase().includes(searchLower) ||
      item.contact.includes(search) ||
      item.companyAddress.toLowerCase().includes(searchLower)
    );
  });

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  // Pagination Helpers
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 5; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="relative min-h-screen space-y-6 p-4 pb-28 text-gray-900 md:p-6 dark:text-gray-100">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 md:text-2xl dark:text-white">
            Company Register
          </h1>
          <p className="dark:text-dark-300 mt-1 text-sm text-gray-500">
            Manage company registrations and details
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
          {/* Add Company Button */}
          <button
            onClick={handleAddNew}
            className="bg-primary-600 hover:bg-primary-700 cursor-pointer rounded-lg px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors"
          >
            Company Register
          </button>

          {/* Export Excel */}
          {/* <button
            title="Export Excel"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:bg-emerald-50 dark:border-gray-700 dark:bg-gray-800"
          >
            <FaFileExcel className="h-6 w-6 text-emerald-600" />
          </button> */}

          {/* Export PDF */}
          {/* <button
            title="Export PDF"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:bg-red-50 dark:border-gray-700 dark:bg-gray-800"
          >
            <FaFilePdf className="h-6 w-6 text-red-600" />
          </button> */}

          {/* Refresh */}
          {/* <button
            title="Refresh"
            onClick={handleRefresh}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800"
          >
            <ArrowPathIcon className="h-6 w-6 text-gray-600 dark:text-gray-400" />
          </button> */}
        </div>
      </div>

      {/* Search */}
      <div className="relative w-full max-w-md">
        <MagnifyingGlassIcon className="absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search by company name, email, or contact..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="dark:border-dark-500 dark:bg-dark-800 w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-4 pl-10 text-sm outline-none"
        />
      </div>

      {/* Table */}
      <div className="dark:bg-dark-800 dark:border-dark-700 rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <Table className="w-full min-w-[1200px]">
            <THead className="dark:bg-dark-700/60 dark:border-dark-600 border-b border-gray-200 bg-gray-100">
              <Tr>
                <Th className="w-12 text-center text-[11px]">SR NO.</Th>
                <Th className="text-[11px]">Company Name</Th>
                <Th className="text-[11px]">Company Address</Th>
                <Th className="text-[11px]">Pincode</Th>
                <Th className="text-[11px]">Contact</Th>
                <Th className="text-[11px]">Email</Th>
                <Th className="text-[11px]">Registration</Th>
                <Th className="text-[11px]">Expiry</Th>
                <Th className="w-20 text-center text-[11px]">Actions</Th>
              </Tr>
            </THead>

            <TBody className="dark:divide-dark-700 divide-y divide-gray-200">
              {currentItems.map((item, index) => (
                <Tr
                  key={item.id}
                  className="dark:hover:bg-dark-700/40 align-middle transition-colors hover:bg-gray-50/30"
                >
                  <Td className="py-3 text-center text-[12px] font-medium text-gray-500">
                    {indexOfFirstItem + index + 1}
                  </Td>
                  <Td className="py-3 text-[12px] font-medium text-gray-900 dark:text-white">
                    {item.companyName}
                  </Td>
                  <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                    {item.companyAddress}
                  </Td>
                  <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                    {item.pincode}
                  </Td>
                  <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                    {item.contact}
                  </Td>
                  <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                    {item.email}
                  </Td>
                  <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                    {item.registration}
                  </Td>
                  <Td className="py-3 text-[12px] text-gray-700 dark:text-gray-300">
                    {item.expiry}
                  </Td>
                  <Td className="py-3 text-center">
                    <Menu as="div" className="relative inline-block text-left">
                      <MenuButton className="dark:hover:bg-dark-600 dark:text-dark-200 inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100">
                        <EllipsisHorizontalIcon className="size-5" />
                      </MenuButton>
                      <Transition
                        as={Fragment}
                        enter="transition ease-out duration-100"
                        enterFrom="transform opacity-0 scale-95"
                        enterTo="transform opacity-100 scale-100"
                        leave="transition ease-in duration-75"
                        leaveFrom="transform opacity-100 scale-100"
                        leaveTo="transform opacity-0 scale-95"
                      >
                        <MenuItems
                          anchor="bottom end"
                          className="dark:bg-dark-800 dark:ring-dark-500 dark:border-dark-500 z-[100] w-36 rounded-lg border border-gray-100 bg-white p-1 shadow-lg ring-1 ring-black/5 [--anchor-gap:4px] focus:outline-none"
                        >
                          <MenuItem>
                            {({ active }) => (
                              <button
                                type="button"
                                onClick={() => handleEdit(item)}
                                className={`${
                                  active
                                    ? "dark:bg-dark-600 bg-gray-50 text-emerald-600 dark:text-emerald-400"
                                    : "dark:text-dark-200 text-gray-700"
                                } flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium`}
                              >
                                <PencilIcon className="size-4" />
                                Edit
                              </button>
                            )}
                          </MenuItem>
                          <MenuItem>
                            {({ active }) => (
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                className={`${
                                  active
                                    ? "bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                                    : "dark:text-dark-200 text-gray-700"
                                } flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium`}
                              >
                                <TrashIcon className="size-4" />
                                Delete
                              </button>
                            )}
                          </MenuItem>
                        </MenuItems>
                      </Transition>
                    </Menu>
                  </Td>
                </Tr>
              ))}
              {currentItems.length === 0 && (
                <Tr>
                  <Td
                    colSpan={9}
                    className="py-12 text-center text-gray-400 dark:text-gray-500"
                  >
                    No records found
                  </Td>
                </Tr>
              )}
            </TBody>
          </Table>
        </div>

        {/* Pagination */}
        {totalItems > 0 && (
          <div className="dark:border-dark-700 dark:bg-dark-800 flex flex-col gap-4 rounded-b-xl border-t border-gray-200 bg-white px-4 py-4 md:flex-row md:items-center">
            <div className="order-1 flex items-center justify-center gap-2 text-sm text-gray-600 md:w-1/3 md:justify-start dark:text-gray-400">
              <span>Show</span>
              <div className="w-20">
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="dark:border-dark-600 dark:bg-dark-700 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 shadow-sm focus:outline-none dark:text-gray-200"
                >
                  {[10, 20, 30, 40, 50, 100].map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <span>entries</span>
            </div>

            <div className="order-2 flex justify-center md:w-1/3">
              <div className="dark:border-dark-700 dark:bg-dark-800 inline-flex items-center space-x-1 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="dark:hover:bg-dark-700 inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent dark:text-gray-400"
                >
                  <ChevronLeftIcon className="size-4" />
                </button>

                {getPageNumbers().map((page, index) =>
                  typeof page === "number" ? (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors ${
                        page === currentPage
                          ? "bg-primary-500 cursor-pointer text-white"
                          : "dark:hover:bg-dark-700 cursor-pointer text-gray-600 hover:bg-gray-100 dark:text-gray-300"
                      }`}
                    >
                      {page}
                    </button>
                  ) : (
                    <span
                      key={index}
                      className="inline-flex size-8 items-center justify-center text-sm text-gray-400 dark:text-gray-500"
                    >
                      {page}
                    </span>
                  ),
                )}

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="dark:hover:bg-dark-700 inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent dark:text-gray-400"
                >
                  <ChevronRightIcon className="size-4" />
                </button>
              </div>
            </div>

            <div className="order-3 flex items-center justify-center text-sm text-gray-500 select-none md:w-1/3 md:justify-end dark:text-gray-400">
              <span>
                {totalItems === 0 ? 0 : indexOfFirstItem + 1} -{" "}
                {Math.min(indexOfLastItem, totalItems)} of {totalItems} entries
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
