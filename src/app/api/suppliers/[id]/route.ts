import { NextRequest, NextResponse } from 'next/server'
import { getSupplier } from '@/lib/supplierData'

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const supplier = getSupplier(params.id)

  if (!supplier) {
    return NextResponse.json(
      { success: false, error: `Supplier '${params.id}' not found` },
      { status: 404 }
    )
  }

  return NextResponse.json({
    success: true,
    timestamp: new Date().toISOString(),
    supplier: {
      id: supplier.id,
      name: supplier.name,
      flag: supplier.flag,
      country: supplier.country,
      city: supplier.city,
      category: supplier.category,
      tier: supplier.tier,
      riskLevel: supplier.riskLevel,
      overallScore: supplier.overallScore,
      annualSpend: supplier.annualSpend,
      contractValue: supplier.contractValue,
      contractExpiry: supplier.contractExpiry,
      lastAuditDate: supplier.lastAuditDate,
      nextAuditDate: supplier.nextAuditDate,
      employeeCount: supplier.employeeCount,
      founded: supplier.founded,
      website: supplier.website,
      description: supplier.description,
      certifications: supplier.certifications,
      contact: supplier.contact,
      riskCategories: supplier.riskCategories,
      timeline: supplier.timeline,
    },
  })
}
