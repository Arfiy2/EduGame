export const SOCKET_EVENTS = {
  JOIN_ROOM: "join_room",
  PLAYER_JOINED: "player_joined",
  SUBMIT_JAWABAN: "submit_jawaban",
  UPDATE_ARENA: "update_arena",
  MULAI_SESI: "mulai_sesi",
  SELESAI_SESI: "selesai_sesi",
};

export function registerSocketEvents(io, socket) {
  // Siswa atau Smartboard masuk ke room berdasarkan kode_room (6 digit)
  socket.on(SOCKET_EVENTS.JOIN_ROOM, ({ kode_room, nama, role }) => {
    socket.join(kode_room);
    io.to(kode_room).emit(SOCKET_EVENTS.PLAYER_JOINED, {
      nama,
      role,
      socketId: socket.id,
    });
  });

  // Guru memulai sesi game di Smartboard
  socket.on(SOCKET_EVENTS.MULAI_SESI, ({ kode_room }) => {
    io.to(kode_room).emit(SOCKET_EVENTS.MULAI_SESI, { status: "berlangsung" });
  });

  // Update skor atau perebutan petak sawah secara realtime
  socket.on(SOCKET_EVENTS.SUBMIT_JAWABAN, (data) => {
    // data: { kode_room, siswa_id, tim, poin_tambahan, baris, kolom }
    io.to(data.kode_room).emit(SOCKET_EVENTS.UPDATE_ARENA, data);
  });

  // Guru mengakhiri sesi game
  socket.on(SOCKET_EVENTS.SELESAI_SESI, ({ kode_room }) => {
    io.to(kode_room).emit(SOCKET_EVENTS.SELESAI_SESI, { status: "selesai" });
  });
}