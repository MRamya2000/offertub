import React, { useState } from 'react';
import { MoveLeft, MoveRight, Eye, Pen, Download, Maximize2 } from 'lucide-react';
// import Sidebar from './components/layouts/sidebar';

interface Proposal {
  name: {
    title: string,
    docId: string
  };
  propertyAsset: string;
  type: string;
  date: string;
  assignedTo: string;
  status: 'Pending' | 'Active';
  owner: string;
}

interface Property {
  id: number;
  title: string;
  subtitle: string;
  bedrooms: number;
  bathrooms: number;
  pricePerSqFt: string;
  area: string;
  image: string;
}

interface TimelineItem {
  id: number;
  property: string;
  duration: string;
}

interface LedgerEntry {
  date: string;
  transactionId: string;
  description: {
    title: string;
    subTitle: string;
  };
  account: string;
  debit: string;
  credit: string;
  balance: string;
  notes: string;
}

interface Document {
  name: string;
}

const AssetManagement: React.FC = () => {
  const [currentProposalPage, setCurrentProposalPage] = useState(1);
  const [currentPropertyPage, setCurrentPropertyPage] = useState(1);
  const [currentLedgerPage, setCurrentLedgerPage] = useState(1);

  const proposals: Proposal[] = [
    {
      name: {
        title: 'Windcrest Renewals',
        docId: 'DOC0001'
      },
      propertyAsset: 'Windcrest Plaza',
      type: 'Lease Extension',
      date: '2025-06-10',
      assignedTo: 'Project Owner',
      status: 'Pending',
      owner: 'Acme Corp'
    },
    {
      name: {
        title: 'Oakwood Disposal',
        docId: 'DOC0001'
      },
      propertyAsset: 'Oakwood Towers',
      type: 'Sale',
      date: '2025-06-10',
      assignedTo: 'OfferHub Staff',
      status: 'Active',
      owner: 'Beta Group'
    },
    {
      name: {
        title: 'Seaview Expansion',
        docId: 'DOC0001'
      },
      propertyAsset: 'Seaview Apartments',
      type: 'Acquisition',
      date: '2025-06-10',
      assignedTo: 'Accountant',
      status: 'Active',
      owner: 'Acme Corp'
    }
  ];

  const properties: Property[] = [
    {
      id: 1,
      title: 'Mountain View Properties',
      subtitle: 'Hilltop Villas',
      bedrooms: 4,
      bathrooms: 3,
      pricePerSqFt: '₹10000/Sq Ft',
      area: '2500 Sq Ft',
      image: '/assets/images/hilltopVillas.svg'
    },
    {
      id: 2,
      title: 'Mountain View Properties',
      subtitle: 'Hilltop Villas',
      bedrooms: 4,
      bathrooms: 3,
      pricePerSqFt: '₹10000/Sq Ft',
      area: '2500 Sq Ft',
      image: '/assets/images/hilltopVillas.svg'
    },
    {
      id: 3,
      title: 'Mountain View Properties',
      subtitle: 'Hilltop Villas',
      bedrooms: 4,
      bathrooms: 3,
      pricePerSqFt: '₹10000/Sq Ft',
      area: '2500 Sq Ft',
      image: '/assets/images/hilltopVillas.svg'
    },
    {
      id: 4,
      title: 'Mountain View Properties',
      subtitle: 'Hilltop Villas',
      bedrooms: 4,
      bathrooms: 3,
      pricePerSqFt: '₹10000/Sq Ft',
      area: '2500 Sq Ft',
      image: '/assets/images/hilltopVillas.svg'
    }
  ];

  const timelineItems: TimelineItem[] = [
    { id: 1, property: 'Windcrest Property', duration: '3 Yrs' },
    { id: 2, property: 'Oakwood', duration: '3 Yrs' },
    { id: 3, property: 'Midtown Property', duration: '3 Yrs' }
  ];

  const ledgerEntries: LedgerEntry[] = [
    {
      date: '2025-06-10',
      transactionId: 'TBS838434',
      description: {
        title: 'Rent Collected',
        subTitle: 'Windcrest Renewals'
      },
      account: 'Revenue',
      debit: '₹0',
      credit: '₹1.1Cr',
      balance: '₹0',
      notes: 'Lease Q4'
    },
    {
      date: '2025-06-10',
      transactionId: 'TBS838434',
      description: {
        title: 'Repair Expense',
        subTitle: 'Oakwood Disposal'
      },
      account: 'Maintenance',
      debit: '₹80k',
      credit: '₹0',
      balance: '₹80k',
      notes: 'Invoice 4489'
    },
    {
      date: '2025-06-10',
      transactionId: 'TBS838434',
      description: {
        title: 'Repair Expense',
        subTitle: 'Seaview Expansion'
      },
      account: 'Revenue',
      debit: '₹0',
      credit: '₹0',
      balance: '₹80k',
      notes: 'Lease Q4'
    }
  ];

  const documents: Document[] = [
    { name: 'Windcrest Lease Agreement' },
    { name: 'Oakwood Maintenance Manual' },
    { name: 'Oakwood Maintenance Manual' },
    { name: 'Oakwood Maintenance Manual' },
    { name: 'Mathison Insurance Policy' },
    { name: 'Seaview Expansion Approval' },
    { name: 'Canyon Repair Invoice' }
  ];

  const renderPagination = (currentPage: number, totalPages: number, onPageChange: (page: number) => void) => (
    <div className="flex items-center justify-between mb-5 pt-4 ">
      <button onClick={() => onPageChange(Math.max(1, currentPage - 1))} className="flex items-center gap-1.5 px-4 py-2 text-sm text-[#414651] border rounded-[8px] ml-6">
        <MoveLeft size={16} />
        Previous
      </button>
      <div className="flex items-center gap-2">
        {[1, 2, 3].map((pageNum) => (
          <button key={pageNum} onClick={() => onPageChange(pageNum)} className={`w-8 h-8 rounded text-sm ${currentPage === pageNum ? 'bg-[#FAFAFA] text-[#252B37]' : 'text-gray-600 hover:bg-gray-100'}`}>
            {pageNum}
          </button>
        ))}
        <span className="text-gray-400 text-sm">...</span>
        {[8, 9, 10].map((pageNum) => (
          <button key={pageNum} onClick={() => onPageChange(pageNum)} className={`w-8 h-8 rounded text-sm ${currentPage === pageNum ? 'bg-[#FAFAFA] text-[#252B37]' : 'text-gray-600 hover:bg-gray-100'}`}>
            {pageNum}
          </button>
        ))}
      </div>
      <button onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} className="flex items-center gap-1.5 px-4 py-2 text-sm text-gray-600 border rounded-[8px] mr-6">
        Next
        <MoveRight size={16} />
      </button>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FFFFFF]">
      {/* <Sidebar /> */}

      <div className="flex-1 ml-0 lg:ml-60">
        <div className="p-6 max-w-[1600px] mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-[#00082A]">Management</h1>
          </div>

          {/* Top Row: Proposals and My Documents */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
            <div className="lg:col-span-2 bg-white rounded-xl border border-[#D3D3D3] shadow-sm">
              <h2 className="text-lg font-semibold text-[#181D27] pt-5 pl-6 mb-5">Proposals</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#E9EAEB] bg-[#FAFAFA]">
                      <th className="text-left py-3 px-6 text-xs font-medium text-[#717680]">Name</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#717680]">Property/Asset</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#717680]">Type</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#535862]">Date</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#535862]">Assigned To</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#535862]">Status</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#535862]">Owner</th>
                      <th className="py-3 px-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {proposals.map((proposal, idx) => (
                      <tr key={idx} className="border-b border-[#E9EAEB] hover:bg-gray-50">
                        <td className="py-4 px-6">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-xs font-medium text-[#181D27]">
                              {proposal.name.title}
                            </span>
                            <span className="text-[11px] text-[#535862]">
                              {proposal.name.docId}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-3 text-xs text-[#535862]">{proposal.propertyAsset}</td>
                        <td className="py-4 px-3 text-xs text-[#535862]">{proposal.type}</td>
                        <td className="py-4 px-3 text-xs text-[#535862]">{proposal.date}</td>
                        <td className="py-4 px-3 text-xs text-[#535862]">{proposal.assignedTo}</td>
                        <td className="py-4 px-3">
                          <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-medium border ${proposal.status === 'Pending' ? 'bg-[#FFEAEA] border-[#FFB9B9] text-[#E21E1E]' : 'bg-[#EFF8FF] border-[#B2DDFF] text-[#175CD3]'}`}>
                            {proposal.status}
                          </span>
                        </td>
                        <td className="py-4 px-3 text-xs text-[#535862]">{proposal.owner}</td>
                        <td className="py-4 px-3">
                          <div className="flex items-center gap-2">
                            <button className="p-1 rounded"><Eye size={18} className="text-[#535862]" /></button>
                            <button className="p-1 rounded"><Pen size={18} className="text-[#535862]" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {renderPagination(currentProposalPage, 10, setCurrentProposalPage)}
              </div>
            </div>

            <div className="bg-[#F9F9FA] rounded-xl border border-[#D3D3D3] shadow-sm">
              <h2 className="text-lg font-semibold text-[#000000] mb-2 pt-6 pl-6">My Documents</h2>
              <div className="space-y-1">
                {documents.map((doc, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3 px-6 rounded-lg">
                    <span className="text-sm text-[#000000]">{doc.name}</span>
                    <button className="flex items-center gap-1.5 text-[#000000]">
                      <span className="text-sm font-medium">Download</span>
                      <Download size={12} className='rounded-full bg-[#506AE0] text-[white] w-5 h-5' />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Managed Properties - 4 cards per row for 1920, 1440, 1024 */}
          <div className="bg-white rounded-xl border border-[#D3D3D3] shadow-sm mb-5">
            <h2 className="text-lg font-semibold text-[#181D27] mb-5 pt-5 pl-6">Managed Properties</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-5 px-6 pb-6">
              {properties.map((property) => (
                <div
                  key={property.id}
                  className="
                      relative 
                      bg-[#FFFFFF]
                      bg-[url('/assets/images/residental_bg_img.svg')]
                      bg-cover bg-center bg-no-repeat 
                      rounded-[10px] 
                      shadow-[0_0_15px_0_rgba(0,0,0,0.15)] 
                      transition-all duration-300 
                      w-full max-w-[400px] min-h-[138px] h-auto
                      flex p-[14px] gap-[10px] items-start
                      2xl:scale-100 xl:scale-[0.96] lg:scale-[0.93] md:scale-[0.9]
                      xl:p-[12px] lg:p-[10px] md:p-[8px]
                    "
                >
                  {/* Property Image */}
                  <img
                    src={property.image}
                    alt={property.subtitle}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-size="12"%3EProperty%3C/text%3E%3C/svg%3E';
                    }}
                    className="
                        object-cover rounded-[8px] flex-shrink-0
                        w-[130px] h-auto 2xl:h-[110px]
                        xl:w-[120px] lg:w-[110px] md:w-[100px] sm:w-[90px]
                        max-w-[130px] min-w-[80px]
                      "
                  />

                  {/* Content Section */}
                  <div className="flex flex-col justify-between flex-1 overflow-hidden h-auto">
                    <div>
                      <p className="text-[#656565] font-medium text-[14px] xl:text-[13px] lg:text-[12px] md:text-[12px]">
                        {property.title}
                      </p>
                      <p className="text-[#000A35] font-semibold text-[16px] xl:text-[15px] lg:text-[14px] md:text-[13px] truncate ">
                        {property.subtitle}
                      </p>
                    </div>

                    <div className="flex gap-[6px] flex-wrap mt-1">
                      <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                        <span>{property.bedrooms} Bedroom</span>
                      </div>
                      <div className="flex items-center gap-[4px] bg-[#000A35] text-white text-[10px] xl:text-[9px] lg:text-[9px] px-[6px] py-[2px] rounded-[12px] font-medium">
                        <span>{property.bathrooms} Bath</span>
                      </div>
                    </div>

                    {/* Area and Price Section */}
                    <div className="flex justify-between items-end">
                      <div className="flex flex-col">
                        <p className="text-[#808080] font-medium text-[12px] xl:text-[11px] lg:text-[11px] mt-1">
                          {property.pricePerSqFt}
                        </p>
                        <div className="flex items-center gap-[4px] text-[#808080] mt-1">
                          <Maximize2 size={14} className="xl:w-[13px] lg:w-[12px]" />
                          <span className="text-[14px] xl:text-[13px] lg:text-[12px] font-medium text-[#808080] mb-[-2px]">
                            {property.area}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {renderPagination(currentPropertyPage, 10, setCurrentPropertyPage)}
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            <div className="lg:col-span-2 bg-[#F9F9FA] rounded-xl border border-[#D3D3D3] shadow-sm">
              <div className="p-6 pb-4">
                <h2 className="text-lg font-semibold text-black">
                  Asset Lifecycle Timeline
                </h2>
              </div>
              <hr className="border-[#D3D3D3]" />
              <div className="p-6 space-y-8">
                {timelineItems.map((item) => (
                  <div key={item.id}>
                    <h3 className="text-base font-medium text-black mb-3">
                      {item.id}. {item.property}
                    </h3>
                    <div className="flex items-center gap-4">
                      {/* Timeline */}
                      <div className="relative w-full">
                        {/* Center reference */}
                        <div className="relative h-6">
                          {/* Base line */}
                          <div className="absolute top-1/2 left-0 w-full h-1.5 -translate-y-1/2 bg-[#E5E7EB] rounded-full" />
                          {/* Progress line */}
                          <div
                            className="absolute top-1/2 left-0 h-1.5 -translate-y-1/2 rounded-full"
                            style={{ width: "100%", background: "linear-gradient(90deg, #AFD5FF 0%, #5C9EEA 45%, #009224 100%)", }} />
                          {/* Dots */}
                          <div className="absolute left-[6%] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#AFD5FF]" />
                          <div className="absolute left-[28%] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#5C9EEA]" />
                          <div className="absolute left-[50%] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#4CB0A6]" />
                          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#009224]" />
                        </div>
                        {/* Labels */}
                        <div className="relative mt-4 h-4">
                          <span className="absolute left-[6%] -translate-x-1/2 text-sm text-[#3F3F3F]">
                            Acquisition
                          </span>
                          <span className="absolute left-[28%] -translate-x-1/2 text-sm text-[#3F3F3F]">
                            Operation
                          </span>
                          <span className="absolute left-[50%] -translate-x-1/2 text-sm text-[#3F3F3F]">
                            Maintenance
                          </span>
                        </div>
                      </div>

                      {/* 3 Years */}
                      <span className="text-md font-semibold text-[#009224] whitespace-nowrap mb-8">
                        3 Yrs
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="p-6 pt-4 pb-5 flex justify-end">
                <button className="flex items-center gap-2 text-sm font-medium text-[#414651] border border-[#D5D7DA] px-4 py-2 rounded-lg">
                  View all →
                </button>
              </div>
            </div>

            <div className="lg:col-span-3 bg-white rounded-xl border border-[#D3D3D3] shadow-sm">
              <h2 className="text-lg font-semibold text-[#181D27] mb-5 pt-5 pl-6">Ledger</h2>
              <hr className="border-[#D3D3D3]" />
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#D3D3D3] bg-[#FAFAFA]">
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#717680]">Date</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#717680]">Transaction ID</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#717680]">Description</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#717680]">Account</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#535862]">Debit</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#535862]">Credit</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#535862]">Balance</th>
                      <th className="text-left py-3 px-3 text-xs font-medium text-[#535862]">Notes</th>
                      <th className="py-3 px-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {ledgerEntries.map((entry, idx) => (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3.5 px-3 text-xs text-[#535862]">{entry.date}</td>
                        <td className="py-3.5 px-3 text-xs text-[#535862]">{entry.transactionId}</td>
                        <td className="py-3.5 px-3">
                          <div className="flex flex-col">
                            <span className="text-xs text-[#535862]">
                              {entry.description.title}
                            </span>
                            <span className="text-xs font-medium text-[#181D27]">
                              {entry.description.subTitle}
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 px-3 text-xs text-[#535862]">{entry.account}</td>
                        <td className="py-3.5 px-3">
                          <span className={`inline-flex items-center justify-center min-w-[50px] px-2.5 py-1 rounded-full border border-[#C9C9C9] bg-[#F0F0F0] text-[11px] font-medium `}>{entry.debit}</span>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className={`inline-flex items-center justify-center min-w-[50px] px-2.5 py-1 rounded-full border border-[#C9C9C9] bg-[#F0F0F0] text-[11px] font-medium `}>{entry.credit}</span>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className={`inline-flex items-center justify-center min-w-[50px] px-2.5 py-1 rounded-full border border-[#C9C9C9] bg-[#F0F0F0] text-[11px] font-medium `}>{entry.balance}</span>
                        </td>
                        <td className="py-3.5 px-3 text-xs text-[#535862]">{entry.notes}</td>
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-1.5">
                            <button className="p-1 hover:bg-gray-100 rounded"><Eye size={16} className="text-[#535862]" /></button>
                            <button className="p-1 hover:bg-gray-100 rounded"><Pen size={16} className="text-[#535862]" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {renderPagination(currentLedgerPage, 10, setCurrentLedgerPage)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetManagement;