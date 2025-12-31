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

const ADDRESS = '127.0.0.1:50051';
const client = new notesProto.NoteService(ADDRESS, grpc.credentials.createInsecure())

client.list({}, (error, notes) => {
  if (!error) {
    console.log(notes)
  } else {
    console.error(error)
  }
})

client.getNote({ id: '1' }, (error, response) => {
  if (!error) {
    console.log(response)
  } else {
    console.error(error)
  }
})