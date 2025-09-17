// prisma/seed.ts
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Créer le Super Admin
  const hashedPassword = await bcrypt.hash('admin123!', 12)
  
  const superAdmin = await prisma.user.create({
    data: {
      email: 'admin@afrifluence.com',
      password: hashedPassword,
      firstName: 'Super',
      lastName: 'Admin',
      phone: '+228 70 25 65 65',
      role: 'SUPER_ADMIN'
    }
  })

  console.log('Super Admin créé:', superAdmin)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
