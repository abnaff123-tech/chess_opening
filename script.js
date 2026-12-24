/* ============================================================
   Chess Opening Trainer — standalone script
   Extracted from index.html (data <script id="data"> + main <script>).
   Requires chess.js (0.10.3) to be loaded before this file:

     <script src="https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js"></script>
     <script src="script.js"></script>

   All DOM ids expected: board, name, note, msg, chat, q, ask, askrow,
   coachOn, moves, tree, stats, pick, back, next, hint, reveal,
   reset, other, flip, wipe, plus [data-o] / [data-m] buttons.
   ============================================================ */

/* ------------------------------------------------------------
   1. Opening data
   ------------------------------------------------------------
   Each line: [variation, name, moves]. {text} explains the move
   before it; shared prefixes merge into one tree.
------------------------------------------------------------ */
const C='e4{Claims the centre.} c6{The Caro-Kann: prepare ...d5 without shutting in the c8 bishop.} ',D=C+'d4{White builds the full pawn centre.} d5{Challenge e4 at once.} ',
A=D+'e5{The Advance: White gains space.} ',AF=A+'Bf5{Develop the bishop outside the pawn chain before ...e6.} ',X=D+'exd5{The Exchange: the structure becomes fixed.} cxd5{Recapture toward the centre and open the c-file for Black.} ',
P=X+'c4{The Panov-Botvinnik Attack: White hits d5.} Nf6{Defend d5 with development.} Nc3 ',N=D+'Nc3{Defends e4.} dxe4{Release the tension to free your game.} Nxe4 ',
Z='e4{Takes the centre.} e5 Nf3{Attacks e5.} Nc6 c3{The Ponziani: prepare d4 with a pawn able to recapture.} ',ZN=Z+'Nf6{Black counterattacks e4.} ',ZD=Z+'d5{Black strikes at once, using the fact that c3 takes the b1 knight’s square.} ';
const DATA={caro:[
['Advance','Short Variation',AF+'Nf3{Quiet development.} e6 Be2 c5{Hit the base of the chain at d4.} Be3 cxd4 Nxd4 Ne7{The knight heads to c6 without blocking the f5 bishop.}'],
['Advance','Tal (4.h4)',AF+'h4{Threatens g4 and h5 to trap the bishop.} h5{Stops the pawn and keeps h7 from being a trap.} Bd3 Bxd3{Trade your good bishop off safely.} Qxd3 e6 Nf3 Qa5+ Bd2 Qa6{Offer a queen trade to kill White’s attack.}'],
['Advance','Bayonet (4.g4)',AF+'g4{A lunge to gain time on the bishop.} Be4{Make White weaken further.} f3 Bg6 h4 h5{Break up the pawn wedge; White’s king is now loose.}'],
['Advance','Botvinnik-Carls (3...c5)',A+'c5{Attack d4 immediately, accepting a tempo loss.} dxc5 e6{Open the bishop to win the pawn back.} a3 Bxc5 Nf3 Ne7{Head for c6 or g6 to pressure e5.}'],
['Classical','4...Bf5 Main Line',N+'Bf5{Develop with tempo on the knight.} Ng3 Bg6 h4{Gains space and threatens h5.} h6{Make a retreat square on h7.} Nf3 Nd7{Stops Ne5 from annoying the bishop.} h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bf4 Ngf6 O-O-O Be7{Solid. Castle and aim for ...c5.}'],
['Karpov/Smyslov','4...Nd7 5.Ng5',N+'Nd7{Prepare ...Ngf6 so you can recapture with a knight.} Ng5 Ngf6 Bd3 e6 N1f3 Bd6 Qe2 h6{Safe only now: Nxe6 tricks no longer work.} Ne4 Nxe4 Qxe4 Nf6 Qe2 Qc7'],
['Karpov/Smyslov','4...Nd7 5.Bc4',N+'Nd7 Bc4{Eyes f7.} Ngf6 Ng5 e6{Shut the diagonal to f7.} Qe2 Nb6{Hit the bishop. Do not play ...h6 yet, because Nxf7 wins.} Bb3 h6 N5f3 a5{Gain queenside space and harass the bishop.}'],
['4...Nf6','Bronstein-Larsen',N+'Nf6 Nxf6+ gxf6{Gain the g-file and central control at the cost of structure.} c3 Bf5 Nf3 e6 g3 Nd7 Bg2 Qc7{Prepare to castle long.}'],
['4...Nf6','Tartakower',N+'Nf6 Nxf6+ exf6{Easy development and a safe king, though White has the better queenside majority.} c3 Bd6 Bd3 O-O Qc2 Re8+{Bring the rook to the open file with check.} Ne2 h6'],
['Exchange','4.Bd3 Rubinstein setup',X+'Bd3{Controls f5.} Nc6 c3{Builds a solid triangle.} Nf6 Bf4 Bg4{Develop the bishop before ...e6.} Qb3 Qd7{Guards b7 and d5’s flank.} Nd2 e6 Ngf3 Bxf3 Nxf3 Bd6{Trade dark bishops; later push ...b5.}'],
['Exchange','5...Qc7 system',X+'Bd3 Nc6 c3 Qc7{Stops Bf4 and keeps ...Bg4 available.} Ne2 Bg4 f3 Bd7 Bf4 e5{Use the queen’s support to break in the centre.} dxe5 Nxe5'],
['Panov','5...Nc6',P+'Nc6{Pressure d4.} Nf3 Bg4{Pin the defender of d4.} cxd5 Nxd5 Qb3 Bxf3 gxf3 e6 Qxb7 Nxd4{The key counterblow.} Bb5+ Nxb5 Qc6+ Ke7 Qxb5 Qd7{Offer a queen trade to reach a sound ending.}'],
['Panov','5...e6',P+'e6{The solid choice, supporting d5.} Nf3 Be7 cxd5 Nxd5{White now has an isolated d-pawn to target.} Bd3 Nc6 O-O O-O'],
['Panov','5...g6',P+'g6{Fianchetto to aim at d4.} Qb3 Bg7 cxd5 O-O Be2 Nbd7{Plan ...Nb6 to regain the pawn.}'],
['Two Knights','3...Bg4',C+'Nc3 d5 Nf3{The Two Knights: flexible development.} Bg4{Pin the knight.} h3 Bxf3 Qxf3 e6 d4 Nf6 Bd3 dxe4 Nxe4 Qxd4{Grab the pawn, but develop carefully afterwards.}'],
['Two Knights','3...dxe4',C+'Nc3 d5 Nf3 dxe4{Simplify the centre.} Nxe4 Nf6 Nxf6+ exf6 d4 Bd6{A Tartakower-style setup.}'],
['Two Knights','3...Nf6',C+'Nc3 d5 Nf3 Nf6{Invite e5 and use the e4 square.} e5 Ne4 Ne2 Qb6{Pressure b2 and d4.} d4 c5 dxc5 Qxc5 Ned4 Nc6'],
['Fantasy','3...dxe4',D+'f3{The Fantasy: White wants a big centre.} dxe4 fxe4 e5{Exploit the weakened a7-g1 diagonal.} Nf3 Bg4{Pin the knight that guards d4.} Bc4 Nd7 O-O Ngf6'],
['Fantasy','3...e6',D+'f3 e6{A sturdy, French-like answer.} Nc3 Bb4{Pin the defender of e4.} a3 Bxc3+ bxc3 dxe4 fxe4 e5{Hit the doubled-pawn centre.}'],
['Sidelines','King’s Indian Attack',C+'d3{A slow setup.} d5 Nd2 e5{Take the space White left you.} Ngf3 Bd6 g3 Nf6 Bg2 O-O O-O Re8'],
['Sidelines','Accelerated Panov',C+'c4{Hits d5 before it appears.} d5 exd5 cxd5 cxd5 Nf6{Regain the pawn with a piece, not the queen.} Nc3 Nxd5 Nf3 Nc6'],
['Sidelines','Hillbilly Attack',C+'Bc4{An early bishop that runs into ...d5.} d5{Gain a tempo.} exd5 cxd5 Bb3 Nf6 d4 Nc6']],
ponz:[
['3...Nf6','Main line 5...Ne7',ZN+'d4{Seize the centre.} Nxe4 d5{Kick the c6 knight.} Ne7 Nxe5{Regain the pawn.} Ng6 Nxg6 hxg6 Qe2{Pin and attack the e4 knight.} Qe7 Be3'],
['3...Nf6','Fraser 5...Bc5',ZN+'d4 Nxe4 d5 Bc5{Black sacrifices a piece for an attack on f2.} dxc6{Accept: take the knight.} Bxf2+ Ke2 Bb6 Qd5{Threatens mate on f7 and hits the knight.} Nf2 cxd7+ Bxd7 Rg1{Stay calm; your extra material counts if the king survives.}'],
['3...Nf6','4...exd4 5.e5 Ne4',ZN+'d4 exd4 e5{Gain space and hit the knight.} Ne4 Qe2{Pin pressure on the e-file.} f5 exf6{En passant opens the position.} d5 Nbd2{Challenge the advanced knight.} Qxf6 Nxe4 dxe4 Qxe4+ Be6'],
['3...d5 4.Qa4','4...f6',ZD+'Qa4{Pin the c6 knight and pressure e5.} f6{Holds e5 but weakens the king.} Bb5{Pile onto the pin.} Ne7 exd5 Qxd5 O-O{Get safe, then open the centre with d4.} Bd7 d4'],
['3...d5 4.Qa4','4...Nf6',ZD+'Qa4 Nf6{A pawn sacrifice for development.} Nxe5{Take it.} Bd6 Nxc6 bxc6 d3{Secure e4.} O-O Be2'],
['3...d5 4.Qa4','4...Bd7',ZD+'Qa4 Bd7{Breaks the pin.} exd5 Nd4 Qd1{Retreat and keep the extra pawn.} Nxf3+ Qxf3 Nf6 Bc4{Defend d5.}'],
['3...d5 4.Qa4','4...dxe4',ZD+'Qa4 dxe4 Nxe5 Qd5{Attacks the knight.} Nxc6 Qxc6 Qxc6+{Trade into an ending with the better structure.} bxc6'],
['3...d5 4.Bb5','4...dxe4',ZD+'Bb5{Pins the knight.} dxe4 Nxe5 Qd5{Hits both the bishop and knight.} Qa4{Holds them both.} Ne7 f4{Support the knight.} Bd7 Nxd7 Kxd7 O-O'],
['Countergambit','3...f5',Z+'f5{A sharp countergambit.} d4{Meet a flank strike in the centre.} fxe4 Nxe5 Nf6 Bg5{Pin the defender of e4.} d6 Nxc6 bxc6'],
['Sidelines','3...d6',Z+'d6{Passive but solid.} d4 Nf6 Bd3{Defends e4.} Be7 O-O O-O'],
['Sidelines','3...Be7',Z+'Be7 d4 d6 d5{Gain space and push the knight home.} Nb8 Bd3 Nf6'],
['Sidelines','3...Bc5',Z+'Bc5{Looks natural but invites d4 with tempo.} d4 exd4 cxd4{The ideal centre.} Bb4+ Bd2 Bxd2+ Nbxd2 d5{Black’s key break against your centre.}']]};
const I='e4 e5 Nf3 Nc6 Bc4{The Italian: aim at f7.} ',IG=I+'Bc5 ',GC=IG+'c3{Prepares d4.} ',T=I+'Nf6{The Two Knights: counterattack e4.} ',NG=T+'Ng5{Double attack on f7.} ',
K='d4 Nf6 c4 g6{The King’s Indian: let White build a centre, then strike it.} ',KN=K+'Nc3 Bg7 e4 d6{Stops e5 and prepares ...e5.} ',CL=KN+'Nf3 O-O Be2 e5{The thematic central break.} ';
DATA.ital=[
['Giuoco Pianissimo','Modern main line',GC+'Nf6 d3{Slow, safe build-up.} d6 O-O O-O Re1 a6 Bb3 Ba7 h3{Stops ...Bg4; next Nbd2-f1-g3.}'],
['Giuoco Piano','Greco, Møller Attack',GC+'Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Bxc3 d5{The Møller: ignore the piece and gain space.} Bf6 Re1 Ne7 Rxe4 d6 Bg5 Bxg5 Nxg5'],
['Giuoco Piano','5.d4 6.e5',GC+'Nf6 d4 exd4 e5 d5{The key reply.} Bb5 Ne4 cxd4 Bb6'],
['Giuoco Piano','4...Qe7',GC+'Qe7{Holds e5.} d4 Bb6 O-O d6'],
['Evans Gambit','Accepted 5...Ba5',IG+'b4{The Evans: give a pawn for time.} Bxb4 c3 Ba5 d4 exd4 O-O Nge7 cxd4 d5'],
['Evans Gambit','Accepted 5...Be7',IG+'b4 Bxb4 c3 Be7 d4 Na5{Hit the bishop.} Be2 exd4 Qxd4'],
['Evans Gambit','Declined',IG+'b4 Bb6{Declines and keeps things solid.} a4 a6 Nc3'],
['Two Knights','4.Ng5 main line',NG+'d5{The only good way to block.} exd5 Na5{Sacrifice a pawn for activity.} Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Bd6'],
['Two Knights','4.d3 quiet',T+'d3{Avoids early tactics.} Be7 O-O O-O Re1 d6 c3 Na5 Bb5'],
['Two Knights','4.d4 open',T+'d4{Open the centre.} exd4 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6 O-O Bc5'],
['Two Knights','Max Lange Attack',T+'d4 exd4 O-O Bc5 e5 d5 exf6 dxc4 Re1+ Be6 Ng5 Qd5{Qxf6 would lose to Nxe6.} Nc3 Qf5'],
['Hungarian','3...Be7',I+'Be7{Quiet and solid.} d4 d6 d5 Nb8 Bd3'],
['Traps','Fried Liver Attack',NG+'d5 exd5 Nxd5{Risky: it allows a sacrifice.} Nxf7{The Fried Liver drags the king out.} Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O'],
['Traps','Traxler Counterattack',NG+'Bc5{Black ignores the threat to f7.} Nxf7 Bxf2+ Kxf2 Nxe4+ Kg1 Qh4 g3 Nxg3 hxg3 Qxg3+ Kf1 Rf8'],
['Traps','Traxler, safer 5.Bxf7+',NG+'Bc5 Bxf7+{The practical choice for White.} Ke7 Bd5 Rf8 O-O'],
['Traps','Møller greed trap',GC+'Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3 Qb3 Bxa1{Too greedy.} Bxf7+ Kf8 Bg5 Ne7 Ne5 Bxd4 Bg6 d5 Qf3+ Bf5 Bxf5'],
['Traps','Blackburne Shilling',I+'Nd4{A trap: it invites Nxe5.} Nxe5{The mistake to avoid as White.} Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#{Smothered mate.}'],
['Traps','Shilling refuted',I+'Nd4 Nxd4{Simply trade: White is better.} exd4 O-O'],
['Traps','Légal’s Mate',I+'d6 Nc3 Bg4 h3 Bh5{Losing; ...Bxf3 was needed.} Nxe5 Bxd1{Black should play ...Nxe5 instead.} Bxf7+ Ke7 Nd5#'],
['Traps','Jerome Gambit (unsound)',IG+'Bxf7+{Objectively bad, but tricky in blitz.} Kxf7 Nxe5+ Nxe5 Qh5+ Ke6 Qf5+ Kd6 d4']];
DATA.kid=[
['Classical','Mar del Plata',CL+'O-O Nc6 d5 Ne7{Clears the f-pawn.} Ne1 Nd7 Be3 f5 f3 f4{Lock the centre and storm the kingside.} Bf2 g5'],
['Classical','Bayonet Attack',CL+'O-O Nc6 d5 Ne7 b4{White races on the queenside.} Nh5 Re1 f5 Ng5 Nf6'],
['Classical','Petrosian (7.d5)',CL+'d5 a5{Secure c5 for a knight.} Bg5 h6 Bh4 Na6'],
['Classical','Gligoric (7.Be3)',CL+'Be3 Ng4{Chase the bishop.} Bg5 f6 Bh4 Nc6'],
['Classical','Exchange',CL+'dxe5 dxe5 Qxd8 Rxd8 Bg5 Re8 Nd5 Nxd5 cxd5 c6'],
['Traps','Exchange e5 trap',CL+'dxe5 dxe5 Qxd8 Rxd8 Nxe5{Looks like a free pawn.} Nxe4{Win it back using the g7 bishop.} Nxe4 Bxe5'],
['Sämisch','6...c5 gambit',KN+'f3{The Sämisch: a very solid centre.} O-O Be3 c5{A sound pawn offer.} dxc5 dxc5 Qxd8 Rxd8 Bxc5 Nc6'],
['Sämisch','6...e5',KN+'f3 O-O Be3 e5 d5 Nh5 Qd2 f5'],
['Four Pawns','Main line',KN+'f4{Maximum space.} O-O Nf3 c5{Attack the big centre.} d5 e6 Be2 exd5 cxd5 Re8'],
['Averbakh','6.Bg5',KN+'Be2 O-O Bg5{Discourages an immediate ...e5.} c5 d5 h6 Bf4 e6 dxe6 Bxe6'],
['Makogonov','5.h3',KN+'h3 O-O Nf3 e5 d5 Na6{Head for c5.}'],
['Fianchetto','Panno',K+'Nf3 Bg7 g3 O-O Bg2 d6 O-O Nc6 Nc3 a6{Prepare ...b5.} d5 Na5 Nd2 c5'],
['Fianchetto','6...Nbd7',K+'Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5 e4 c6'],
['Anti-systems','London setup','d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3 c5{Hit d4.}'],
['Anti-systems','Torre Attack','d4 Nf6 Nf3 g6 Bg5 Bg7 Nbd2 O-O c3 d6 e4 c5']];
const VI='e4 e5 Nc3{The Vienna: keeps f4 available.} ',SC='e4 e5 Nf3 Nc6 d4{The Scotch: open the centre at once.} exd4 ',SX=SC+'Nxd4 ',QD='e4 d5{The Scandinavian: challenge e4 immediately.} exd5 ',QN=QD+'Qxd5 Nc3{Gain time on the queen.} ';
DATA.vien=[
['Vienna Gambit','3...d5 main',VI+'Nf6 f4{The Vienna Gambit.} d5{The right reply.} fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 f5'],
['Vienna Gambit','5.Qf3',VI+'Nf6 f4 d5 fxe5 Nxe4 Qf3{Hit the knight.} Nc6 Bb5 Nxc3 dxc3'],
['Vienna Gambit','3...exf4 trap',VI+'Nf6 f4 exf4{A mistake in practice.} e5{The knight has no good square.} Qe7 Qe2 Ng8 Nf3 Nc6 d4'],
['2...Nc6 gambits','Hamppe-Allgaier',VI+'Nc6 f4 exf4 Nf3 g5 h4 g4 Ng5 h6 Nxf7{A speculative sacrifice.} Kxf7'],
['2...Nc6 gambits','Steinitz Gambit',VI+'Nc6 f4 exf4 d4 Qh4+ Ke2{The king walks, but White owns the centre.} d5 exd5 Bg4+ Nf3 O-O-O'],
['3.Bc4','Quiet line',VI+'Nf6 Bc4 Nc6 d3 Na5{Trade off the bishop.}'],
['3.Bc4','Frankenstein-Dracula',VI+'Nf6 Bc4 Nxe4 Qh5{Threatens mate on f7.} Nd6 Bb3 Nc6 Nb5 g6 Qf3 f5 Qd5 Qe7 Nxc7+ Kd8 Nxa8 b6'],
['Traps','4.Nxe4 fork trick',VI+'Nf6 Bc4 Nxe4 Nxe4 d5{Fork: Black regains the piece.} Bd3 dxe4 Bxe4'],
['Traps','Early Qg4',VI+'Nc6 Bc4 Bc5 Qg4{Eyes g7.} Qf6{Looks natural, but White has a shot.} Nd5 Qxf2+ Kd1 Kf8 Nh3 Qd4 d3'],
['3.g3','Mieses',VI+'Nf6 g3 d5 exd5 Nxd5 Bg2 Nxc3 bxc3'],
['3.g3','2...Nc6 fianchetto',VI+'Nc6 g3 g6 Bg2 Bg7 d3 d6'],
['Sidelines','2...Bc5',VI+'Bc5 Nf3 d6 d4 exd4 Nxd4 Nf6']];
DATA.scot=[
['4...Nf6','Mieses',SX+'Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6{Pin the c4 pawn.} b3 O-O-O'],
['4...Nf6','5.Nc3',SX+'Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O O-O Bg5'],
['4...Bc5','5.Be3',SX+'Bc5 Be3 Qf6{Pile up on d4.} c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O d6'],
['4...Bc5','5.Nxc6',SX+'Bc5 Nxc6 Qf6{In-between move threatening mate on f2.} Qd2 dxc6 Nc3 Be6'],
['4...Bc5','5.Nb3',SX+'Bc5 Nb3 Bb6 a4 a6 Nc3'],
['4...Qh4','Steinitz',SX+'Qh4{Greedy but dangerous.} Nc3 Bb4 Be2 Qxe4 Nb5 Bxc3+ bxc3 Kd8 O-O'],
['Gambits','Scotch Gambit 4...Nf6',SC+'Bc4{The Scotch Gambit.} Nf6 e5 d5 Bb5 Ne4 Nxd4 Bc5'],
['Gambits','Göring Gambit',SC+'c3 dxc3 Nxc3 Bb4 Bc4 d6 O-O Bxc3 bxc3'],
['Gambits','Double Göring',SC+'c3 dxc3 Bc4 cxb2 Bxb2{Two pawns for fast development.} d6 O-O'],
['Traps','Bxf7+ trick',SC+'Bc4 Bc5 c3 dxc3{Allows a tactic.} Bxf7+ Kxf7 Qd5+{Forks king and bishop.} Kf8 Qxc5+'],
['Traps','4...Nxd4 mistake',SX+'Nxd4{This only centralises the White queen.} Qxd4 d6 Nc3'],
['Sidelines','3...d6',"e4 e5 Nf3 Nc6 d4 d6 d5 Nce7"]];
DATA.scan=[
['3...Qa5','Main line',QN+'Qa5 d4 Nf6 Nf3 c6{An escape route for the queen.} Bc4 Bf5 Bd2 e6 Qe2 Bb4 O-O-O Nbd7'],
['3...Qa5','6.Ne5',QN+'Qa5 d4 Nf6 Nf3 Bf5 Ne5 c6 g4 Be6'],
['3...Qd6','...a6 line',QN+'Qd6 d4 Nf6 Nf3 a6 g3 Bg4 Bg2 Nc6'],
['3...Qd6','...c6 line',QN+'Qd6 d4 Nf6 Nf3 c6 Ne5 Nbd7'],
['3...Qd8','Retreat',QN+'Qd8 d4 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3 c6'],
['2...Nf6','Modern',QD+'Nf6{Regain the pawn with the knight.} d4 Nxd5 Nf3 g6 Be2 Bg7'],
['2...Nf6','4.c4',QD+'Nf6 d4 Nxd5 c4 Nb6 Nc3'],
['2...Nf6','Portuguese',QD+'Nf6 d4 Bg4{Activity over the pawn.} f3 Bf5 c4 e6 dxe6 Nc6'],
['2...Nf6','Icelandic Gambit',QD+'Nf6 c4 e6{Gambit for rapid development.} dxe6 Bxe6 Nf3 Qe7'],
['2...Nf6','3.Bb5+',QD+'Nf6 Bb5+ Bd7 Be2 Nxd5'],
['Traps','4.b4 gambit',QN+'Qa5 b4{Know this surprise: take it.} Qxb4 Rb1 Qd6'],
['Traps','Portuguese e2 trade',QD+'Nf6 d4 Bg4 Be2 Bxe2 Qxe2 Qxd5']];
DATA.anti=[
['1. vs 3...Qa5','Bc4, Bd2 and Nd5',QN+'Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2{Sets up discovered threats on the queen.} e6 Nd5{Wins the bishop pair.} Qd8 Nxf6+ Qxf6 Qe2'],
['2. vs 3...Qd6','Ne5 and Nc4',QN+'Qd6 d4 Nf6 Nf3 c6 Ne5{A strong central outpost.} Nbd7 Nc4 Qc7 Qf3'],
['3. vs 2...Nf6','3.d4 and c4',QD+'Nf6 d4{Simple development; no need to hold d5.} Nxd5 Nf3 g6 Be2 Bg7 O-O O-O c4{Kick the knight and take space.} Nb6 Nc3'],
['4. vs 3...Qd8','Classical set-up',QN+'Qd8 d4 Nf6 Bc4 Bf5 Nf3 e6 O-O c6 Re1']];

/* ------------------------------------------------------------
   2. State, parsing and helpers
------------------------------------------------------------ */
const $=i=>document.getElementById(i),G={p:'♟',n:'♞',b:'♝',r:'♜',q:'♛',k:'♚'},PN={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'},game=new Chess(),NOTE={},LINES={},DAY=864e5;
for(const o in DATA)LINES[o]=DATA[o].map(([g,n,s])=>{
  const m=[];
  for(const x of s.matchAll(/([^\s{}]+)(?:\{([^}]*)\})?/g)){m.push(x[1]);if(x[2])NOTE[o+m.join(' ')]=x[2]}
  const k=o+':'+g+':'+n,
    better={'scan:3...Qa5:Main line':'Main line 6.Bc4','scan:3...Qa5:6.Ne5':'5...Bf5 6.Ne5','scan:3...Qd6:...a6 line':'5...a6','scan:3...Qd6:...c6 line':'5...c6 6.Ne5','scan:3...Qd8:Retreat':'5.Nf3 Bg4','scan:2...Nf6:Modern':'Modern 3...Nxd5 4.Nf3 g6','scan:2...Nf6:4.c4':'3...Nxd5 4.c4 Nb6','vien:3.Bc4:Quiet line':'4.d3 Na5','vien:3.g3:Mieses':'Mieses 3...d5','scot:4...Nf6:Mieses':'Mieses 6.e5'};
  return{g,n,m,full:g+' – '+(better[k]||n),id:DATA[o].filter(x=>x[1]==n).length>1?k:o+':'+n}
});

let S={lines:{},stats:{}};try{S=JSON.parse(localStorage.openings)||S}catch(e){}
const save=()=>{try{localStorage.openings=JSON.stringify(S)}catch(e){}};

let op='caro',mode='explore',scope='all',line=LINES.caro[0],ply=0,miss=0,errors=0,aided=false,sel=null,flip=true,flash={},timer;
const me=()=>['caro','kid','scan'].includes(op)?1:0,
  say=t=>$('msg').textContent=t,
  st=()=>S.stats[op]||(S.stats[op]={ok:0,bad:0,streak:0}),
  due=()=>LINES[op].filter(l=>S.lines[l.id]&&S.lines[l.id].due<=Date.now()),
  pool=()=>scope=='due'?due():LINES[op].filter(l=>scope=='all'||scope=='g:'+l.g||scope==l.id),
  same=(l,n)=>l.m.slice(0,n).join(' ')==line.m.slice(0,n).join(' '),
  btn=(t,f,c)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;if(c)b.className=c;return b},
  num=(m,i)=>(i%2?'':i/2+1+'.')+m;

/* ------------------------------------------------------------
   3. Variation picker
------------------------------------------------------------ */
function options(){
  const p=$('pick');p.innerHTML='';
  p.add(new Option('All lines','all'));
  p.add(new Option('Review due ('+due().length+')','due'));
  [...new Set(LINES[op].map(l=>l.g))].forEach(g=>{
    const o=document.createElement('optgroup');o.label=g;
    o.append(new Option('All '+g,'g:'+g));
    LINES[op].filter(l=>l.g==g).forEach(l=>
      o.append(new Option((S.lines[l.id]&&S.lines[l.id].due<=Date.now()?'• ':'')+l.full,l.id)));
    p.append(o)
  });
  p.value=scope
}

/* ------------------------------------------------------------
   4. Board rendering
------------------------------------------------------------ */
function board(){
  const h=game.history({verbose:true}),last=h[h.length-1],
    to=sel?game.moves({square:sel,verbose:true}).map(m=>m.to):[],b=$('board');
  b.innerHTML='';
  for(let i=0;i<64;i++){
    const j=flip?63-i:i,r=j>>3,f=j%8,s='abcdefgh'[f]+(8-r),p=game.get(s),e=document.createElement('button');
    e.className=['sq',(r+f)%2&&'d',p&&p.color,last&&(s==last.from||s==last.to)&&'last',s==sel&&'sel',to.includes(s)&&'dot',flash[s]].filter(Boolean).join(' ');
    e.textContent=p?G[p.type]+'\uFE0E':'';
    e.dataset.s=s;
    if(p){const g=document.createElement('span');g.className='pc';g.dataset.p=p.color+p.type;e.textContent='';e.append(g)}
    if(i%8==0)e.dataset.r=8-r;
    if(i>55)e.dataset.f=s[0];
    e.setAttribute('aria-label',s+(p?' '+(p.color=='w'?'white ':'black ')+PN[p.type]:''));
    e.onclick=ev=>{if(!ev.detail)press(s)};
    b.append(e)
  }
  decorate(b);motion(b)
}

/* ------------------------------------------------------------
   5. Piece animation
------------------------------------------------------------ */
let past=[],act=null,dropped=false,grab=null;
function motion(b){
  const hist=game.history({verbose:true}),n=hist.length,now=performance.now();
  if(n!=past.length){
    act=n==past.length+1?{m:hist[n-1],t:now,drop:dropped}
      :n==past.length-1?{m:past[past.length-1],t:now,undo:true}:null;
    past=hist
  }
  const pc=s=>b.querySelector(`[data-s="${s}"] .pc`);
  if(game.in_check())for(const e of b.querySelectorAll(`.pc[data-p="${game.turn()}k"]`)){
    e.parentNode.classList.add('chk');
    e.animate([{transform:'translateX(0)'},{transform:'translateX(-7%) rotate(-7deg)'},{transform:'translateX(7%) rotate(7deg)'},{transform:'translateX(-4%) rotate(-3deg)'},{transform:'none'}],{duration:500,delay:380})
  }
  const D=480,el=act?now-act.t:D*2;
  if(!act||el>D+350||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const {m,undo,drop}=act,w=b.clientWidth/8,
    xy=s=>{const f=s.charCodeAt(0)-97,r=8-s[1];return flip?[7-f,7-r]:[f,r]},
    run=(e,k,o)=>{const a=e.animate(k,o);a.currentTime=el;return a},
    glide=(from,to,hop)=>{
      const g=pc(to);if(!g)return;
      const [x,y]=xy(from),[u,v]=xy(to),dx=(x-u)*w,dy=(y-v)*w,tilt=Math.sign(u-x)*7,
        at=(p,s,r,up)=>`translate(${dx*(1-p)}px,${dy*(1-p)-up*w}px) scale(${s}) rotate(${r}deg)`,
        sh=(y,bl,a)=>`drop-shadow(0 ${y}px ${bl}px rgba(0,0,0,${a}))`;
      g.style.zIndex=5;
      run(g,drop
        ?[{transform:'scale(1.22)',filter:sh(10,7,.45)},{transform:'scale(1.1,.86)',offset:.4},{transform:'scale(.95,1.06)',offset:.7},{transform:'none',filter:sh(0,0,0)}]
        :[{transform:at(0,1,0,0),filter:sh(0,0,0)},
          {transform:at(.12,1.18,-tilt/2,hop*.3),filter:sh(7,5,.4),offset:.15},
          {transform:at(.55,1.32,tilt,hop),filter:sh(16,9,.35),offset:.48},
          {transform:at(.96,1.14,tilt/3,hop*.15),filter:sh(6,4,.4),offset:.76},
          {transform:'scale(1.12,.86)',filter:sh(1,1,.4),offset:.85},
          {transform:'scale(.96,1.05)',offset:.93},
          {transform:'none',filter:sh(0,0,0)}],
        {duration:drop?260:D,easing:'cubic-bezier(.35,.05,.25,1)'})
    };
  const hop=m.piece=='n'?.8:.22;
  if(undo)glide(m.to,m.from,hop);else glide(m.from,m.to,hop);
  if(/[kq]/.test(m.flags)){
    const r=m.to[1],k=m.flags.includes('k'),a=(k?'h':'a')+r,z=(k?'f':'d')+r;
    if(undo)glide(z,a,.5);else glide(a,z,.5)
  }
  if(m.captured){
    const s=m.flags.includes('e')?m.to[0]+m.from[1]:m.to,sq=b.querySelector(`[data-s="${s}"]`);
    if(undo){
      const g=pc(s);
      if(g)run(g,[{opacity:0,transform:'scale(.2) rotate(-90deg)'},{opacity:1,transform:'scale(1.15)',offset:.7},{opacity:1,transform:'none'}],{duration:D})
    }else{
      const add=(c,k,o)=>{const e=document.createElement('span');e.className=c;sq.append(e);run(e,k,o).onfinish=()=>e.remove();return e};
      const ghost=add('pc',[{opacity:1,transform:'none'},{opacity:1,transform:'scale(.9)',offset:.55},{opacity:0,transform:'translateY(45%) scale(.25) rotate(75deg)'}],{duration:D+150,fill:'both'});
      ghost.dataset.p=(m.color=='w'?'b':'w')+m.captured;
      add('ring',[{opacity:0,transform:'scale(.2)'},{opacity:.9,transform:'scale(.5)',offset:.05},{opacity:0,transform:'scale(1.8)'}],{duration:350,delay:D*.75,fill:'both'})
    }
  }
}

/* drag ghost */
$('board').addEventListener('pointerdown',e=>{if(drag&&sel==drag)grab={x:e.clientX,y:e.clientY}});
document.addEventListener('pointermove',e=>{
  if(!grab||!drag)return;
  const x=e.clientX-grab.x,y=e.clientY-grab.y,g=$('board').querySelector(`[data-s="${drag}"] .pc`);
  if(!g||(!dropped&&Math.hypot(x,y)<6))return;
  dropped=true;g.style.zIndex=5;g.style.transform=`translate(${x}px,${y}px) scale(1.22)`;g.style.filter='drop-shadow(0 10px 7px #0007)'
});
const release=()=>{if(!grab)return;grab=null;if(dropped){dropped=false;board()}};
document.addEventListener('pointerup',release);
document.addEventListener('pointercancel',release);

/* ------------------------------------------------------------
   6. Move arrows
------------------------------------------------------------ */
function decorate(b){
  const at=s=>{const f=s.charCodeAt(0)-97,r=8-s[1];return flip?[7-f,7-r]:[f,r]};
  if(mode!='explore')return;
  const want=line.m[ply],
    next=[...new Set(LINES[op].filter(l=>same(l,ply)).map(l=>l.m[ply]).filter(Boolean))]
      .sort((p,q)=>(p==want)-(q==want));
  let svg='';
  for(const san of next){
    const m=game.moves({verbose:true}).find(x=>x.san==san);if(!m)continue;
    const [x,y]=at(m.from).map(n=>n+.5),[u,v]=at(m.to).map(n=>n+.5),
      d=Math.hypot(u-x,v-y),i=(u-x)/d,j=(v-y)/d,
      c=san==want?'#ffaa00':'#2b7fd4',bx=u-i*.4,by=v-j*.4;
    svg+=`<g opacity="${san==want?.92:.6}"><path d="M${x+i*.25} ${y+j*.25}L${bx} ${by}" pathLength="1" stroke="${c}" stroke-width="${san==want?.17:.12}" stroke-linecap="round"/><polygon fill="${c}" points="${u},${v} ${bx-j*.24},${by+i*.24} ${bx+j*.24},${by-i*.24}"/></g>`
  }
  b.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 8 8" aria-hidden="true">${svg}</svg>`)
}

/* ------------------------------------------------------------
   7. Draw / UI sync
------------------------------------------------------------ */
function draw(){
  board();
  const s=st(),t=s.ok+s.bad,hide=mode=='drill'&&ply<line.m.length;
  $('stats').textContent=`Move ${Math.ceil(ply/2)}/${Math.ceil(line.m.length/2)} | Accuracy ${t?Math.round(100*s.ok/t)+'%':'–'} | Streak ${s.streak} | Review due ${due().length}`;
  const shared=LINES[op].filter(l=>same(l,ply));
  $('name').textContent=shared.length<2||scope==line.id
    ?line.full
    :(shared.every(l=>l.g==line.g)
      ?line.g
      :document.querySelector(`[data-o=${op}]`).textContent.replace(/ \(.*/,''))
     +' – '+shared.length+' lines share these moves';
  let note='Starting position.';
  for(let i=ply;i>0;i--){
    const n=NOTE[op+line.m.slice(0,i).join(' ')];
    if(n){note=(i<ply?'Plan since '+num(line.m[i-1],i-1)+': ':num(line.m[i-1],i-1)+' — ')+n;break}
  }
  $('note').textContent=note;
  const ml=$('moves');ml.innerHTML='';
  line.m.slice(0,hide?ply:99).forEach((m,i)=>{
    const fork=new Set(LINES[op].filter(l=>same(l,i)).map(l=>l.m[i])).size>1;
    ml.append(btn(num(m,i)+(fork?' ⑂':''),()=>{if(mode=='explore')jump(line,i+1)},i==ply-1?'on':''))
  });
  if(!ml.firstChild)ml.textContent='Moves appear here.';
  $('tree').hidden=mode=='drill';
  if(mode=='explore'){$('tree').innerHTML='';$('tree').append(tree(pool().length?pool():LINES[op],0))}
  for(const k of ['o','m'])document.querySelectorAll(`[data-${k}]`).forEach(e=>
    e.setAttribute('aria-pressed',e.dataset[k]==(k=='o'?op:mode)));
  $('next').hidden=mode=='drill';
  $('other').hidden=mode!='drill';
  options();coach()
}

/* ------------------------------------------------------------
   8. Variation tree
------------------------------------------------------------ */
function tree(ls,d){
  const ul=document.createElement('ul'),kids={};
  ls.forEach(l=>{if(l.m[d])(kids[l.m[d]]=kids[l.m[d]]||[]).push(l)});
  for(const k in kids){
    const li=document.createElement('li'),g=kids[k],l=g[0];let i=d;
    do{
      const n=i+1;
      li.append(btn(num(l.m[i],i),()=>jump(l,n),ply==n&&line.m.slice(0,n).join()==l.m.slice(0,n).join()?'on':''));
      i++
    }while(l.m[i]&&g.every(x=>x.m[i]==l.m[i]));
    if(g.length==1){const s=document.createElement('small');s.textContent=' '+l.full;li.append(s)}
    else li.append(tree(g,i));
    ul.append(li)
  }
  return ul
}

/* ------------------------------------------------------------
   9. Line control
------------------------------------------------------------ */
function setPly(n){
  clearTimeout(timer);
  ply=Math.max(0,Math.min(n,line.m.length));
  game.reset();line.m.slice(0,ply).forEach(m=>game.move(m));
  sel=null;miss=0;flash={}
}
function jump(l,n){line=l;setPly(n);draw();say('Use Forward, Undo or the arrow keys. ⑂ marks a branch.');auto()}
function start(l){
  line=l;errors=0;aided=false;setPly(0);draw();
  if(mode=='drill'){say('Find the book moves.');auto()}
  else{say('Follow the arrows: orange is this line, blue is another branch.');auto()}
}
function pick(){
  let p=pool();if(!p.length){scope='all';p=pool()}
  const d=p.filter(l=>due().includes(l)),from=d.length?d:p,
    rest=from.filter(l=>l!=line),
    a=mode=='drill'&&rest.length?rest:from;
  start(mode=='drill'?a[Math.random()*a.length|0]:p[0])
}
function auto(){
  clearTimeout(timer);
  if(ply<line.m.length&&ply%2!=me())timer=setTimeout(()=>{
    game.move(line.m[ply++]);flash={};draw();finish();auto()
  },750)
}
function finish(){
  if(mode!='drill'||ply<line.m.length)return;
  const r=S.lines[line.id];
  if(errors||aided){S.lines[line.id]={box:0,due:Date.now()}}
  else if(r&&r.due<=Date.now()){r.box++;r.due=Date.now()+[1,3,7,14,30][Math.min(r.box-1,4)]*DAY}
  save();draw();
  say((errors||aided?'Line complete. It is queued under Review due.':'Line complete, clean!')+' Press New line to continue.')
}
function weak(){errors++;S.lines[line.id]={box:0,due:Date.now()}}
function mark(cls){const c=new Chess(game.fen()),m=c.move(line.m[ply]);flash={[m.from]:cls,[m.to]:cls};return m}

/* ------------------------------------------------------------
   10. Making a move
------------------------------------------------------------ */
function move(from,to){
  const m=game.move({from,to,promotion:'q'});sel=null;if(!m)return draw();
  const n=ply,alt=LINES[op].find(l=>same(l,n)&&l.m[n]==m.san),want=line.m[n];
  if(mode=='explore'){
    if(!alt){game.undo();say(m.san+' is not in this repertoire.');return draw()}
    if(want!=m.san)line=alt;
    ply++;flash={};draw();say(m.san+' is a book move.');return auto()
  }
  if(m.san!=want&&alt&&scope=='all'&&!due().includes(line)){line=alt}
  if(m.san==line.m[n]){
    const s=st();if(!miss&&!aided){s.ok++;s.streak++}
    save();ply++;miss=0;
    flash={[m.from]:'ok',[m.to]:'ok'};
    draw();say('Correct: '+m.san);finish();return auto()
  }
  game.undo();
  if(alt){say(m.san+' is book too, but this line plays something else.');return draw()}
  miss++;const s=st();s.bad++;s.streak=0;weak();save();
  if(miss<2){
    const x=new Chess(game.fen()).move(want);
    flash={[from]:'bad',[to]:'bad'};
    say(`Not quite. Hint: move a ${PN[x.piece]}${x.captured?', and there is a capture':''}${want.includes('+')?', with check':''}${want.startsWith('O')?' (castle)':''}.`)
  }else{mark('show');say('The book move is '+want+'. Play it to continue.')}
  draw()
}

/* ------------------------------------------------------------
   11. Input handling
------------------------------------------------------------ */
const mine=()=>ply<line.m.length&&ply%2==me();
function press(s){
  if(!mine())return;
  const p=game.get(s);flash={};
  if(sel&&sel!=s&&!(p&&p.color==game.turn()))return move(sel,s);
  sel=p&&p.color==game.turn()?s:null;board()
}
let drag=null;
$('board').onpointerdown=e=>{
  const s=e.target.dataset.s;if(!s)return;
  e.preventDefault();e.target.releasePointerCapture(e.pointerId);
  drag=s;press(s)
};
document.onpointerup=e=>{
  const s=document.elementFromPoint(e.clientX,e.clientY)?.dataset.s;
  if(drag&&s&&s!=drag&&sel==drag)move(drag,s);
  drag=null
};

/* ------------------------------------------------------------
   12. Buttons / keyboard
------------------------------------------------------------ */
$('back').onclick=()=>{
  if(!ply)return;
  let n=ply-1;while(n>0&&n%2!=me())n--;
  if(mode=='drill')aided=true;
  setPly(n);draw();auto()
};
$('next').onclick=()=>{setPly(ply+1);draw();auto()};
$('hint').onclick=()=>{
  if(!mine())return;
  aided=true;
  const m=mark('sel');flash={[m.from]:'sel'};
  board();say('Move the '+PN[m.piece]+' on '+m.from+'.')
};
$('reveal').onclick=()=>{
  if(!mine())return;
  aided=true;
  if(mode=='drill'){const s=st();s.streak=0;weak();save()}
  mark('show');draw();say('Book move: '+line.m[ply])
};
$('reset').onclick=()=>start(line);
$('other').onclick=pick;
$('flip').onclick=()=>{flip=!flip;board()};
$('pick').onchange=e=>{
  scope=e.target.value;
  if(scope=='due'&&!due().length){scope='all';say('Nothing to review yet.');return options()}
  pick()
};
document.querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{op=e.dataset.o;scope='all';flip=!!me();line=null;pick()});
document.querySelectorAll('[data-m]').forEach(e=>e.onclick=()=>{mode=e.dataset.m;pick()});
$('wipe').onclick=(()=>{
  let armed=0;
  return()=>{
    const b=$('wipe');
    if(armed){S={lines:{},stats:{}};save();draw()}
    armed=!armed;
    b.textContent=armed?'Click again to confirm':'Clear saved progress'
  }
})();
document.onkeydown=e=>{
  if(mode=='explore'&&e.target.tagName!='SELECT'){
    if(e.key=='ArrowLeft')$('back').click();
    if(e.key=='ArrowRight')$('next').click()
  }
};

/* ------------------------------------------------------------
   13. Coach bot
------------------------------------------------------------ */
let sample=null,on=false,ai={},qa=[],busy={},asking=false,status='';
try{ai=JSON.parse(localStorage.coachText)||{};on=localStorage.coachOn=='1'}catch(e){}
const sans=(l,n)=>l.m.slice(0,n).map(num).join(' ');

function coach(){
  const c=$('chat'),l=line,text=ai[l.id];c.innerHTML='';
  const add=(t,k)=>{const p=document.createElement('p');p.textContent=t;if(k)p.className=k;c.append(p)};
  if(!ply)add(`This is ${l.full}. I’ll explain the moves as they are played.`);
  for(let i=0;i<ply;i++){
    const t=text?.[i]||NOTE[op+l.m.slice(0,i+1).join(' ')];
    if(t)add(num(l.m[i],i)+' — '+t)
  }
  qa.filter(x=>x.id==l.id).forEach(x=>add(x.t,x.k));
  if(status)add(status);
  c.scrollTop=c.scrollHeight;
  $('coachOn').hidden=!sample||(on&&!!text);
  if(sample&&on&&!text&&!busy[l.id])explain(l)
}

async function explain(l){
  busy[l.id]=1;status='Writing explanations for this line…';coach();
  try{
    const r=await sample.json(`You are a chess coach. The student plays ${{caro:'Black in the Caro-Kann',ponz:'White in the Ponziani',ital:'White in the Italian Game',kid:'Black in the King’s Indian',vien:'White in the Vienna Game',scot:'White in the Scotch Game',scan:'Black in the Scandinavian',anti:'White against the Scandinavian'}[l.id.split(':')[0]]}. Line: ${sans(l,99)}. Reply with only a JSON array of exactly ${l.m.length} strings, one per move in order, each 1-2 plain sentences on why that move is played (idea, threat or plan). Be accurate and do not mention later moves.`);
    if(!Array.isArray(r)||r.length!=l.m.length)throw 0;
    ai[l.id]=r.map(String);
    try{localStorage.coachText=JSON.stringify(ai)}catch(e){}
    status=''
  }catch(e){
    on=false;
    status='I couldn’t write the explanations just now. Press “Explain every move” to try again.'
  }
  delete busy[l.id];coach()
}

async function ask(){
  const q=$('q').value.trim();if(!q||!sample||asking)return;
  asking=true;
  const l=line,a={id:l.id,t:'…'};
  qa.push({id:l.id,t:q,k:'me'},a);
  $('q').value='';coach();
  try{
    const r=await sample(`You are a concise, accurate chess coach. Opening line: ${l.full}. Moves so far: ${sans(l,ply)||'none'}. FEN: ${game.fen()}. ${mode=='drill'?'The student is being tested: do not reveal the next move.':''} Answer in under 90 words, plain text. Question: ${q}`,{cache:false});
    a.t=r.text
  }catch(e){a.t='I couldn’t answer that just now. Try again in a moment.'}
  asking=false;coach()
}

$('coachOn').onclick=()=>{on=true;status='';try{localStorage.coachOn='1'}catch(e){}coach()};
$('ask').onclick=ask;
$('q').onkeydown=e=>{e.stopPropagation();if(e.key=='Enter')ask()};

/* ------------------------------------------------------------
   14. Boot
------------------------------------------------------------ */
pick();
(async()=>{
  sample=await window.claude?.use('sample')||null;
  $('askrow').hidden=!sample;
  coach()
})();
