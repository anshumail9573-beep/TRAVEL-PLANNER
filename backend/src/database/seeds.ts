// Database seed file for initial data
export async function seedDatabase() {
  try {
    console.log('Seeding database...')
    // Initial data seeding will be added here
    console.log('Database seeded!')
  } catch (error) {
    console.error('Seeding error:', error)
    process.exit(1)
  }
}

seedDatabase()
