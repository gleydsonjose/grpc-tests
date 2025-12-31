import grpc from '@grpc/grpc-js'
import protoLoader from '@grpc/proto-loader'

const PROTO_PATH = 'notes.proto'
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
})
const notesProto = grpc.loadPackageDefinition(packageDefinition)

const notes = [
  { id: '1', title: 'Note 1', content: 'Content 1' },
  { id: '2', title: 'Note 2', content: 'Content 2' }
]
const server = new grpc.Server()

server.addService(notesProto.NoteService.service, {
  list: (_, callback) => {
    callback(null, { notes })
  },
  getNote: (call, callback) => {
    const note = notes.find(({ id }) => id === call.request.id)
    if (note) {
      callback(null, note)
    } else {
      callback({
        code: grpc.status.NOT_FOUND,
        details: 'Note not found'
      })
    }
  }
})

const ADDRESS = '127.0.0.1:50051';
server.bindAsync(ADDRESS, grpc.ServerCredentials.createInsecure(), (err, port) => {
  if (err) {
    console.error(err)
    return
  }
  console.log(`Server running at http://${ADDRESS}`)
})