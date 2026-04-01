export interface FormField {
  id: string;
  label: string;
  type: "text" | "number" | "textarea" | "select" | "email";
  placeholder?: string;
  helperText?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
}

export interface FormSection {
  id: string;
  title: string;
  fields: FormField[];
}

export interface StudioStage {
  id: string;
  label: string;
  icon: string;
  sections: FormSection[];
}

export const STUDIO_STAGES: StudioStage[] = [
  {
    id: "product-definition",
    label: "Setup Product Definition",
    icon: "1",
    sections: [
      {
        id: "product-def",
        title: "Product Definition",
        fields: [
          { id: "product-code", label: "Product Code", type: "text", placeholder: "Enter product code...", required: true },
          { id: "product-name", label: "Product Name", type: "text", placeholder: "Enter product name...", required: true },
          { id: "product-desc", label: "Description", type: "textarea", placeholder: "Describe the product..." },
        ],
      },
    ],
  },
  {
    id: "interest-details",
    label: "Setup Interest Details",
    icon: "2",
    sections: [
      {
        id: "interest",
        title: "Interest Details",
        fields: [
          { id: "interest-type", label: "Interest Type", type: "select", options: [
            { label: "Fixed", value: "fixed" },
            { label: "Floating", value: "floating" },
            { label: "Mixed", value: "mixed" },
          ], required: true },
          { id: "interest-rate", label: "Interest Rate (%)", type: "number", placeholder: "e.g. 12.5" },
          { id: "interest-calc", label: "Calculation Method", type: "select", options: [
            { label: "Actual/365", value: "act365" },
            { label: "Actual/360", value: "act360" },
            { label: "30/360", value: "30360" },
          ] },
        ],
      },
    ],
  },
  {
    id: "loan-params",
    label: "Setup Loan Params",
    icon: "3",
    sections: [
      {
        id: "loan",
        title: "Loan Parameters",
        fields: [
          { id: "min-amount", label: "Minimum Loan Amount", type: "number", placeholder: "e.g. 10000", required: true },
          { id: "max-amount", label: "Maximum Loan Amount", type: "number", placeholder: "e.g. 5000000", required: true },
          { id: "min-tenure", label: "Minimum Tenure (months)", type: "number", placeholder: "e.g. 6" },
          { id: "max-tenure", label: "Maximum Tenure (months)", type: "number", placeholder: "e.g. 360" },
        ],
      },
    ],
  },
  {
    id: "user-defined-data",
    label: "Setup User Defined Data",
    icon: "4",
    sections: [
      {
        id: "udd",
        title: "User Defined Fields",
        fields: [
          { id: "udf-1", label: "UDF 1 Label", type: "text", placeholder: "Label for custom field 1" },
          { id: "udf-2", label: "UDF 2 Label", type: "text", placeholder: "Label for custom field 2" },
          { id: "udf-notes", label: "Notes", type: "textarea", placeholder: "Any notes about user defined data..." },
        ],
      },
    ],
  },
  {
    id: "npa-parameters",
    label: "Setup NPA Parameters",
    icon: "5",
    sections: [
      {
        id: "npa",
        title: "NPA Parameters",
        fields: [
          { id: "npa-days", label: "NPA Classification Days", type: "number", placeholder: "e.g. 90", required: true },
          { id: "npa-category", label: "NPA Category", type: "select", options: [
            { label: "Sub-Standard", value: "sub-standard" },
            { label: "Doubtful", value: "doubtful" },
            { label: "Loss", value: "loss" },
          ] },
          { id: "npa-provision", label: "Provision Rate (%)", type: "number", placeholder: "e.g. 15" },
        ],
      },
    ],
  },
  {
    id: "index-linked-loans",
    label: "Setup Indexed Linked Loans",
    icon: "6",
    sections: [
      {
        id: "index",
        title: "Index Linked Configuration",
        fields: [
          { id: "index-type", label: "Index Type", type: "select", options: [
            { label: "LIBOR", value: "libor" },
            { label: "SOFR", value: "sofr" },
            { label: "MCLR", value: "mclr" },
            { label: "Base Rate", value: "base-rate" },
          ], required: true },
          { id: "spread", label: "Spread (%)", type: "number", placeholder: "e.g. 2.5" },
          { id: "reset-frequency", label: "Reset Frequency", type: "select", options: [
            { label: "Monthly", value: "monthly" },
            { label: "Quarterly", value: "quarterly" },
            { label: "Annually", value: "annually" },
          ] },
        ],
      },
    ],
  },
  {
    id: "invoice-options",
    label: "Setup Invoice Options",
    icon: "7",
    sections: [
      {
        id: "invoice",
        title: "Invoice Options",
        fields: [
          { id: "invoice-format", label: "Invoice Format", type: "select", options: [
            { label: "Standard", value: "standard" },
            { label: "Detailed", value: "detailed" },
            { label: "Summary", value: "summary" },
          ] },
          { id: "invoice-frequency", label: "Invoice Frequency", type: "select", options: [
            { label: "Monthly", value: "monthly" },
            { label: "Quarterly", value: "quarterly" },
            { label: "On Demand", value: "on-demand" },
          ] },
        ],
      },
    ],
  },
  {
    id: "subsidy-details",
    label: "Setup Subsidy Details",
    icon: "8",
    sections: [
      {
        id: "subsidy",
        title: "Subsidy Details",
        fields: [
          { id: "subsidy-type", label: "Subsidy Type", type: "select", options: [
            { label: "Interest Subsidy", value: "interest" },
            { label: "Capital Subsidy", value: "capital" },
            { label: "None", value: "none" },
          ] },
          { id: "subsidy-rate", label: "Subsidy Rate (%)", type: "number", placeholder: "e.g. 3" },
          { id: "subsidy-scheme", label: "Scheme Name", type: "text", placeholder: "e.g. PMAY, MUDRA..." },
        ],
      },
    ],
  },
  {
    id: "business-tx-restrictions",
    label: "Setup Business Transaction Restrictions",
    icon: "9",
    sections: [
      {
        id: "tx-restrictions",
        title: "Transaction Restrictions",
        fields: [
          { id: "max-tx-amount", label: "Max Transaction Amount", type: "number", placeholder: "e.g. 1000000" },
          { id: "allowed-tx", label: "Allowed Transaction Types", type: "textarea", placeholder: "List allowed transaction types..." },
          { id: "restricted-tx", label: "Restricted Transaction Types", type: "textarea", placeholder: "List restricted transaction types..." },
        ],
      },
    ],
  },
  {
    id: "business-day-conventions",
    label: "Setup Business Day Conventions",
    icon: "10",
    sections: [
      {
        id: "bdc",
        title: "Business Day Conventions",
        fields: [
          { id: "convention", label: "Convention", type: "select", options: [
            { label: "Following", value: "following" },
            { label: "Modified Following", value: "modified-following" },
            { label: "Preceding", value: "preceding" },
            { label: "No Adjustment", value: "none" },
          ], required: true },
          { id: "holiday-calendar", label: "Holiday Calendar", type: "text", placeholder: "e.g. IN, US, UK..." },
        ],
      },
    ],
  },
  {
    id: "branch-restrictions",
    label: "Setup Branch Restrictions",
    icon: "11",
    sections: [
      {
        id: "branch",
        title: "Branch Restrictions",
        fields: [
          { id: "allowed-branches", label: "Allowed Branches", type: "textarea", placeholder: "Enter branch codes (comma-separated)..." },
          { id: "restricted-branches", label: "Restricted Branches", type: "textarea", placeholder: "Enter restricted branch codes..." },
        ],
      },
    ],
  },
  {
    id: "channel-access",
    label: "Setup Channel Access",
    icon: "12",
    sections: [
      {
        id: "channel",
        title: "Channel Access",
        fields: [
          { id: "channels", label: "Enabled Channels", type: "select", options: [
            { label: "Branch", value: "branch" },
            { label: "Online Banking", value: "online" },
            { label: "Mobile App", value: "mobile" },
            { label: "API", value: "api" },
          ] },
          { id: "channel-notes", label: "Channel Notes", type: "textarea", placeholder: "Any channel-specific restrictions or notes..." },
        ],
      },
    ],
  },
  {
    id: "accounting-rule",
    label: "Setup Accounting Rule",
    icon: "13",
    sections: [
      {
        id: "accounting",
        title: "Accounting Rule",
        fields: [
          { id: "gl-code", label: "GL Account Code", type: "text", placeholder: "e.g. 1001-LOAN", required: true },
          { id: "accrual-basis", label: "Accrual Basis", type: "select", options: [
            { label: "Daily", value: "daily" },
            { label: "Monthly", value: "monthly" },
          ] },
          { id: "revenue-recognition", label: "Revenue Recognition", type: "select", options: [
            { label: "Cash Basis", value: "cash" },
            { label: "Accrual Basis", value: "accrual" },
          ] },
        ],
      },
    ],
  },
  {
    id: "pricing-details",
    label: "Setup Pricing Details",
    icon: "14",
    sections: [
      {
        id: "pricing",
        title: "Pricing Details",
        fields: [
          { id: "processing-fee", label: "Processing Fee (%)", type: "number", placeholder: "e.g. 1.5" },
          { id: "prepayment-penalty", label: "Prepayment Penalty (%)", type: "number", placeholder: "e.g. 2" },
          { id: "late-payment-fee", label: "Late Payment Fee", type: "number", placeholder: "e.g. 500" },
          { id: "pricing-notes", label: "Pricing Notes", type: "textarea", placeholder: "Any additional pricing details..." },
        ],
      },
    ],
  },
];
