import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createSeries, getSeriesById, updateSeries } from '../api/seriesApi';

// reading status options and empty states
const STATUSES = ['PLANNED', 'READING', 'COMPLETED', 'DROPPED'];
const EMPTY = { title: '', author: '', status: 'READING', totalVolumes: '', coverUrl: '', rating: '' };

/*
        SeriesForm: render and handle:

        - create new and exisinting series edit
        - input updates and val feedback
        - POST/PUT Api submission, redirect to saved series


 */

export default function SeriesForm() {
    const { id } = useParams(); // present when editing
    const navigate = useNavigate();
    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');

    // fetch current series details when ID exists
    useEffect(() => {
        if (!id) return;
        getSeriesById(id)
            .then((s) => setForm({
                title: s.title ?? '',
                author: s.author ?? '',
                status: s.status,
                totalVolumes: s.totalVolumes ?? '',
                coverUrl: s.coverUrl ?? '',
                rating: s.rating ?? '',
            }))
            .catch((e) => setMessage(e.message));
    }, [id]);

    // input from has to sync with input
    const change = (e) => setForm({
        ...form, [e.target.name]: e.target.value
    });

    // form values - on submit create/update request and navigate success
    const submit = async (e) => {
        e.preventDefault();
        const payload = {
            title: form.title,
            author: form.author || null,
            status: form.status,
            totalVolumes: form.totalVolumes === '' ? null : Number(form.totalVolumes),
            coverUrl: form.coverUrl || null,
            rating: form.rating === '' ? null : Number(form.rating),
        };
        try {
            const saved = id ? await updateSeries(id, payload) : await createSeries(payload);
            navigate(`/series/${saved.id}`);
        } catch (err) {
            setErrors(err.errors || {});
            setMessage(err.message);
        }
    };

    // helper to render Bootstrap for error display
    const field = (name, label, type = 'text') => (
        <div className="mb-3">
            <label className="form-label" htmlFor={name}>{label}</label>
            <input
                id={name}
                name={name}
                type={type}
                className={`form-control ${errors[name] ? 'is-invalid' : ''}`}
                value={form[name]}
                onChange={change}
            />
            {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
        </div>
    );

    // series metadata and inputs, title, author
    // submit action
    // API error alert banner
    return (
        <form onSubmit={submit} style={{ maxWidth: 520 }}>
            <h1>{id ? 'Edit series' : 'Add series'}</h1>
            {message && <div className="alert alert-danger mt-3">{message}</div>}
            <div className="mt-3">
                {field('title', 'Title')}
                {field('author', 'Author')}
                <div className="mb-3">
                    <label className="form-label" htmlFor="status">Status</label>
                    <select id="status" name="status" className="form-select" value={form.status} onChange={change}>
                        {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                </div>
                {field('totalVolumes', 'Total volumes', 'number')}
                {field('coverUrl', 'Cover image URL')}
                {field('rating', 'Rating (1-10)', 'number')}
            </div>
            <button className="btn btn-crimson">Save</button>
        </form>
    );
}