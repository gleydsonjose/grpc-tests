package main

import (
	context "context"
	"fmt"
	"log"
	pb "notes"
	"time"

	"google.golang.org/grpc"
)

const (
	address = "127.0.0.1:50051"
)

func main() {
	conn, err := grpc.Dial(address, grpc.WithInsecure(), grpc.WithBlock())
	if err != nil {
		log.Fatalf("failed to connect: %v", err)
	}
	defer conn.Close()

	client := pb.NewNoteServiceClient(conn)

	listNotes(client)

	getNote(client, "1")
}

func listNotes(client pb.NoteServiceClient) {
	ctx, cancel := context.WithTimeout(context.Background(), time.Second)
	defer cancel()

	req := &pb.ListNotesRequest{}

	resp, err := client.List(ctx, req)
	if err != nil {
		log.Fatalf("error to list notes: %v", err)
	}

	fmt.Println("received notes:", resp.Notes)
}

func getNote(client pb.NoteServiceClient, id string) {
	ctx, cancel := context.WithTimeout(context.Background(), time.Second)
	defer cancel()

	req := &pb.NoteRequestByID{Id: id}
	resp, err := client.GetNote(ctx, req)
	if err != nil {
		log.Fatalf("error to get the note: %v", err)
	}

	fmt.Println("received note", resp)
}
