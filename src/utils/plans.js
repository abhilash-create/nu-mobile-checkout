/**
 * plans.js – shared plan definitions used by PlanSelectionModal,
 * OrderSummarySection, and the checkout state calculations.
 *
 * Each plan object:
 *  id          Unique identifier used in state
 *  name        Display name
 *  price       Monthly price in USD (number)
 *  features    Array of feature strings shown in plan cards
 *  accentColor Visual accent for the plan card border / badge
 *  popular     When true, shows a "Most Popular" badge
 */

export const PLANS = [
  {
    id: 'basic',
    name: 'Basic Plan',
    price: 30,
    features: [
      '5GB Data',
      'Unlimited Calls',
      'Unlimited SMS',
      'Wi-Fi Calling',
    ],
    accentColor: '#4CAF50',
    popular: false,
  },
  {
    id: 'unlimited',
    name: 'Unlimited Plan',
    price: 50,
    features: [
      'Unlimited Data',
      'Unlimited Calls',
      'Unlimited SMS',
      'Mobile Hotspot (15GB)',
      'International Calling',
    ],
    accentColor: '#0C8BFC',
    popular: true,
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    price: 70,
    features: [
      'Unlimited Premium Data',
      'Unlimited Calls',
      'Unlimited SMS',
      'Mobile Hotspot (50GB)',
      'International Roaming',
      'Priority Network Access',
    ],
    accentColor: '#7B1FA2',
    popular: false,
  },
];

/**
 * getPlanById – convenience lookup.
 * @param {string} id
 * @returns {object | undefined}
 */
export const getPlanById = (id) => PLANS.find((p) => p.id === id);

/**
 * computeOrderData – derives the OrderSummarySection orderData shape
 * from current checkout state (owner + additional lines).
 *
 * @param {{ deviceCare: boolean }} ownerData
 * @param {Array} lines   Array of line objects
 * @returns {object}  Compatible with OrderSummarySection.orderData prop
 */
export const computeOrderData = (ownerData, lines) => {
  const fmt = (n) =>
    `$${n.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  /* ── Plan charges (recurring) ──────────────────────────────────── */
  const planLineItems = [
    { label: 'Unlimited Plus Plan',          amount: '$65.00' },
    { label: 'International Calling Add-on', amount: '$8.70'  },
  ];
  let planTotal = 73.70;

  // Owner's device care (monthly add-on → goes in plan charges)
  if (ownerData?.deviceCare) {
    planLineItems.push({ label: 'Device Care – Account Owner', amount: '$12.00' });
    planTotal += 12;
  }

  // Additional lines
  lines.forEach((line) => {
    planLineItems.push({
      label: `${line.plan.name} · Line ${line.lineNumber}`,
      amount: fmt(line.plan.price),
    });
    planTotal += line.plan.price;

    if (line.deviceCare) {
      planLineItems.push({
        label: `Device Care · Line ${line.lineNumber}`,
        amount: '$12.00',
      });
      planTotal += 12;
    }
  });

  /* ── Device charges (one-time) ──────────────────────────────────── */
  const deviceLineItems = [
    { label: 'iPhone 15 Pro 256GB',    amount: '$999.00' },
    { label: 'Device Protection Plan', amount: '$42.00'  },
  ];
  const deviceTotal = 1041.00;

  /* ── One-time charges ───────────────────────────────────────────── */
  const taxLineItems   = [{ label: 'Activation fee', amount: '$10.00' }];
  const taxTotal       = 10.00;

  /* ── Total due today (one-time costs only) ──────────────────────── */
  const totalDueToday  = deviceTotal + taxTotal;

  return {
    planCharges:   { total: planTotal,   lineItems: planLineItems   },
    deviceCharges: { total: deviceTotal, lineItems: deviceLineItems },
    taxesAndFees:  { total: taxTotal,    lineItems: taxLineItems    },
    totalDueToday,
  };
};
