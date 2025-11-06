const express = require("express");
const routes = express.Router();

routes.get("/", (req, res) => {
  req.getConnection((err, conn) => {
    if (err) return res.send(err);

    conn.query("SELECT * FROM users_ratings", (err, rows) => {
      if (err) return res.send(err);

      res.json(rows);
    });
  });
});

routes.get("/ratings/:quote", (req, res) => {
  req.getConnection((err, conn) => {
    if (err) return res.send(err);

    conn.query(
      "SELECT * FROM users_ratings WHERE quote_id = ?",
      [req.params.quote],
      (err, rows) => {
        if (err) return res.send(err);

        res.json(rows);
      }
    );
  });
});

routes.get("/favs/:user_id", (req, res) => {
  req.getConnection((err, conn) => {
    if (err) return res.send(err);

    conn.query(
      "SELECT * FROM favs WHERE user_id = ?",
      [req.params.user_id],
      (err, rows) => {
        if (err) return res.send(err);

        res.json(rows);
      }
    );
  });
});

routes.delete("/favs/:id", (req, res) => {
  req.getConnection((err, conn) => {
    if (err) return res.send(err);

    conn.query(
      "DELETE FROM favs WHERE id = ?",
      [req.params.id],
      (err, rows) => {
        if (err) return res.send({
          status: 0,
          msg: err,
          error: true
        });

        res.json({
          status: 1,
          msg: "succesfull",
          ok: true
        });
      }
    );
  });
});

routes.post("/", (req, res) => {
  req.getConnection((err, conn) => {
    if (err) return res.send(err);

    const { rating, comment, user_info, quote_id, user_id } = req.body;

    // Validación de datos
    if (!rating || !user_info || !quote_id || !user_id) {
      return res.status(400).send({
        status: 0,
        msg: "Campos requeridos faltantes",
        error: true,
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).send({
        status: 0,
        msg: "El rating debe estar entre 1 y 5",
        error: true,
      });
    }

    conn.query(
      "INSERT INTO users_ratings set ?",
      {
        rating,
        comment: comment || "",
        user_info,
        quote_id,
        user_id,
      },
      (err, rows) => {
        if (err)
          return res.status(500).send({
            status: 0,
            msg: "Error al guardar rating",
            error: true,
          });

        res.send({
          status: 1,
          msg: "Rating guardado exitosamente",
          ok: true,
        });
      }
    );
  });
});

routes.post("/register_fav", (req, res) => {
  req.getConnection((err, conn) => {
    if (err) return res.send(err);

    const { user_id, quote_id } = req.body;

    // Validación de datos
    if (!user_id || !quote_id) {
      return res.status(400).send({
        status: 0,
        msg: "user_id y quote_id son requeridos",
        error: true,
      });
    }

    conn.query(
      "SELECT * FROM favs WHERE user_id = ? AND quote_id = ?",
      [user_id, quote_id],
      (err, rows) => {
        if (err) return res.status(500).send({
          status: 0,
          msg: "Error al verificar favoritos",
          error: true,
        });

        if(rows.length > 0) {
          return res.send({
            status: 1,
            msg: "Opps la frase ya se encuentra añadida!",
            ok: true,
          });
        }

        conn.query("INSERT INTO favs set ?", [req.body], (err, rows) => {
          if (err)
            return res.status(500).send({
              status: 0,
              msg: "Error al agregar favorito",
              error: true,
            });

          res.send({
            status: 1,
            msg: "Frase añadida correctamente!",
            ok: true,
          });
        });
      }
    );
  });
});

module.exports = routes;
