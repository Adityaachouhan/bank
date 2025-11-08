export function calculateEMI({ principal, annualRate, tenureMonths }) {
  if (!principal || !annualRate || !tenureMonths) {
    return {
      emi: 0,
      totalInterest: 0,
      totalPayment: 0,
      schedule: [],
    }
  }

  const monthlyRate = annualRate / 12 / 100
  const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)
  const denominator = Math.pow(1 + monthlyRate, tenureMonths) - 1
  const emi = denominator === 0 ? principal / tenureMonths : numerator / denominator

  let remaining = principal
  const schedule = []
  let totalInterest = 0

  for (let month = 1; month <= tenureMonths; month += 1) {
    const interestComponent = remaining * monthlyRate
    const principalComponent = emi - interestComponent
    remaining = Math.max(remaining - principalComponent, 0)
    totalInterest += interestComponent

    schedule.push({
      month,
      interestComponent,
      principalComponent,
      balance: remaining,
    })
  }

  const totalPayment = emi * tenureMonths

  return {
    emi,
    totalInterest,
    totalPayment,
    schedule,
  }
}

