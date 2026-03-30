const fastify = require('fastify')({ logger: true })

// Главная страница
fastify.get('/', async (request, reply) => {
  return { status: 'Fastify is running in Docker!', factor: 12 }
})

// Запуск сервера
const start = async () => {
  try {
    // Порт 3000, хост 0.0.0.0 обязателен для Docker
    await fastify.listen({ port: 3000, host: '0.0.0.0' })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()