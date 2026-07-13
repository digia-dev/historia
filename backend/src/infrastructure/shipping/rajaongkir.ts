import { getEnv } from '@config/env'

interface ShippingRate {
  carrier: string
  service: string
  cost: number
  etd: string
}

export class RajaOngkirService {
  private apiKey: string
  private baseUrl: string

  constructor() {
    const env = getEnv()
    this.apiKey = env.RAJAONGKIR_API_KEY ?? ''
    this.baseUrl = 'https://api.rajaongkir.com/starter'
  }

  async getProvinces(): Promise<Array<{ id: string; name: string }>> {
    const res = await fetch(`${this.baseUrl}/province`, {
      headers: { key: this.apiKey },
    })
    const data = (await res.json()) as {
      rajaongkir: { results: Array<{ province_id: string; province: string }> }
    }
    return data.rajaongkir.results.map((p) => ({
      id: p.province_id,
      name: p.province,
    }))
  }

  async getCities(provinceId: string): Promise<Array<{ id: string; name: string }>> {
    const res = await fetch(`${this.baseUrl}/city?province=${provinceId}`, {
      headers: { key: this.apiKey },
    })
    const data = (await res.json()) as {
      rajaongkir: { results: Array<{ city_id: string; city_name: string }> }
    }
    return data.rajaongkir.results.map((c) => ({
      id: c.city_id,
      name: c.city_name,
    }))
  }

  async getShippingCost(params: {
    origin: string
    destination: string
    weight: number
    courier: string
  }): Promise<ShippingRate[]> {
    const res = await fetch(`${this.baseUrl}/cost`, {
      method: 'POST',
      headers: {
        key: this.apiKey,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        origin: params.origin,
        destination: params.destination,
        weight: params.weight.toString(),
        courier: params.courier,
      }),
    })

    const data = (await res.json()) as {
      rajaongkir: {
        results: Array<{
          name: string
          costs: Array<{
            service: string
            cost: Array<{ value: number; etd: string }>
          }>
        }>
      }
    }

    const rates: ShippingRate[] = []
    for (const result of data.rajaongkir.results) {
      for (const cost of result.costs) {
        rates.push({
          carrier: result.name,
          service: cost.service,
          cost: cost.cost[0]!.value,
          etd: cost.cost[0]!.etd,
        })
      }
    }

    return rates
  }
}
