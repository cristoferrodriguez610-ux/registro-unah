import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PERIOD_GRADES_BY_STUDENT } from '../data/periodGradesData';

export default function PeriodGrades() {
  const { currentUser } = useAuth();

  if (!currentUser) return <Navigate to="/login" replace />;

  const studentPeriod = PERIOD_GRADES_BY_STUDENT[currentUser.account] || {
    year: '2026',
    period: '3',
    grades: []
  };

  return (
    <div className="screen active">
      <header className="dipp-header">
        <div className="dipp-logo">
          <span className="logo-box">◆</span>
          <span>
            UNAH
            <br />
            <small style={{ fontWeight: '400', color: '#8795a0' }}>
              DIRECCIÓN DE INGRESO PERMANENCIA Y PROMOCIÓN
            </small>
          </span>
        </div>
        <Link to="/dashboard">
          <button className="header-pill">Cerrar sesión</button>
        </Link>
      </header>

      <main className="page-wrap history-page">
        <div className="page-head">
          <div className="breadcrumb">
            <Link to="/dashboard" style={{ textDecoration: 'none' }}>
              <button
                className="breadcrumb-home"
                style={{
                  background: 'none',
                  border: 0,
                  cursor: 'pointer',
                  color: '#114882',
                  padding: 0
                }}
              >
                Inicio
              </button>
            </Link>{' '}
            / <b>Calificaciones del Período</b>
          </div>
          <h1>CALIFICACIONES DEL PERÍODO</h1>
          <p>
            Notas del período actual ({studentPeriod.year} - Período {studentPeriod.period})
          </p>
        </div>

        <div className="student-history-card">
          <div className="student-history-title">♙ &nbsp; Información del Estudiante</div>
          <div className="student-history-body">
            <img
              className="history-student-photo"
              src={currentUser.photo}
              alt="Foto del estudiante"
            />

            <div className="student-history-info">
              <div className="h-info">
                <label>♙ &nbsp; NO. CUENTA</label>
                <div className="h-value">{currentUser.account}</div>
              </div>
              <div className="h-info">
                <label>⌂ &nbsp; CENTRO</label>
                <div className="h-value">{currentUser.campus}</div>
              </div>
              <div className="h-info full">
                <label>♙ &nbsp; NOMBRE COMPLETO</label>
                <div className="h-value">{currentUser.name}</div>
              </div>
              <div className="h-info full">
                <label>♧ &nbsp; CARRERA</label>
                <div className="h-value">{currentUser.career}</div>
              </div>
            </div>

            <div className="history-indexes">
              <div className="history-index">
                <span>ÍNDICE GLOBAL</span>
                <strong>{currentUser.globalIndex}</strong>
              </div>
              <div className="history-index period">
                <span>ÍNDICE PERÍODO</span>
                <strong>{currentUser.periodIndex}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="history-table-card">
          <div className="history-table-heading">
            ▥ &nbsp; Calificaciones — {studentPeriod.year} / Período {studentPeriod.period}
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="history-reference-table">
              <thead>
                <tr>
                  <th>CODIGO</th>
                  <th>ASIGNATURA</th>
                  <th>UV</th>
                  <th>SECCION</th>
                  <th>AÑO</th>
                  <th>PERIODO</th>
                  <th>CALIFICACION</th>
                  <th>OBS</th>
                </tr>
              </thead>
              <tbody>
                {studentPeriod.grades.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.code}</td>
                    <td>{item.name}</td>
                    <td>{item.uv}</td>
                    <td>{item.section}</td>
                    <td>{item.year}</td>
                    <td>{item.period}</td>
                    <td>{item.grade}</td>
                    <td>{item.obs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <footer className="history-footer">
          <div className="footer-brand">◆ &nbsp; UNAH·DIPP</div>
          <p>
            Dirección de Ingreso, Permanencia y Promoción — Universidad Nacional Autónoma de
            Honduras.
          </p>
          <div className="history-footer-grid">
            <div>
              <strong>ACCESOS RÁPIDOS</strong>
              Sistema de pregrado
              <br />
              Sistema de posgrado
              <br />
              Campus Virtual
              <br />
              Administración DIPP
              <br />
              Políticas de privacidad
            </div>
            <div>
              <strong>CONTACTO</strong>
              ⌖ &nbsp; Ciudad Universitaria
              <br />
              Tegucigalpa, M.D.C. Honduras
              <br />
              <br />
              <strong>ASESORÍA Y ATENCIÓN</strong>
              <span className="gold">
                soportematriculadipp@unah.edu.hn
                <br />
                2216–3002
              </span>
              <br />
              <br />
              <strong>CALIFICACIONES</strong>
              <span className="gold">calificacionesdipp@unah.edu.hn</span>
              <br />
              <br />
              <strong>ARCHIVO</strong>
              <span className="gold">archivo.cu5@unah.edu.hn</span>
            </div>
          </div>
          <div className="history-footer-bottom">
            <span>◉ UNAH</span>
            <span>© 2026 Universidad Nacional Autónoma de Honduras</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
