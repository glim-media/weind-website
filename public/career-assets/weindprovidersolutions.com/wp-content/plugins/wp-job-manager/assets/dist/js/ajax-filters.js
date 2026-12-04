jQuery(document).ready(function(t) {
    function e(e) {
        return !(!window.sessionStorage || "function" != typeof window.sessionStorage.setItem || t(document.body).hasClass("disable-job-manager-form-state-storage") || e.data("disable-form-state-storage"))
    }

    function i(e) {
        var i = t("div.job_listings").index(e),
            a = e.data("post_id");
        return void 0 !== a && a || (a = window.location.href.replace(location.hash, "")), "job_listing_" + a + "_" + i
    }

    function a(e) {
        var i = e.data("post_id"),
            a = t("div.job_listings").index(e);
        return i ? a > 0 ? "job-page-" + i + "-" + (a + 1) : "job-page-" + i : a > 0 ? "job-page-" + (a + 1) : "job-page"
    }

    function n(t) {
        var e = new URL(window.location.href),
            i = parseInt(e.searchParams.get(a(t)), 10);
        return i > 0 ? i : 1
    }

    function o(t, a) {
        if (!e(t)) return !1;
        "object" != typeof a && (a = {});
        var n = i(t);
        try {
            return window.sessionStorage.setItem(n, JSON.stringify(a))
        } catch (t) {}
        return !1
    }

    function s(t) {
        if (!e(t)) return !1;
        var a = i(t);
        try {
            var n = window.sessionStorage.getItem(a);
            if (n) return JSON.parse(n)
        } catch (t) {}
        return !1
    }

    function r(t, i) {
        if (!e(t) || !t) return !1;
        var a = s(t);
        return !!a && (a.persist_results = i, o(t, a))
    }

    function l(t) {
        if (!e(t) || !t) return !1;
        var i = s(t);
        if (!i) return !1;
        var a = t.find(".job_filters");
        return i.form = a.serialize(), o(t, i)
    }

    function d(e, i, a) {
        var n = e.find(".job_listings"),
            o = e.find(".showing_jobs");
        if ("boolean" != typeof a && (a = !1), "string" == typeof i.showing && i.showing || i.showing_links) {
            var s = jQuery("<span>").html(i.showing || "&nbsp;");
            o.show().html("").html(i.showing_links).prepend(s)
        } else o.hide();
        return i.showing_all ? o.addClass("wp-job-manager-showing-all") : o.removeClass("wp-job-manager-showing-all"), i.html && (a ? n.append(i.html) : n.html(i.html)), !0 === e.data("show_pagination") ? (e.find(".job-manager-pagination").remove(), i.pagination && e.append(i.pagination)) : (!i.found_jobs || i.max_num_pages <= i.data.page ? t(".load_more_jobs:not(.load_previous)", e).hide() : t(".load_more_jobs", e).show(), t(".load_more_jobs", e).removeClass("loading").data("page", i.data.page), t("li.job_listing", n).css("visibility", "visible")), !0
    }
    t(document).on("click", "a", function() {
        t("div.job_listings").each(function() {
            l(t(this))
        })
    }), t(document).on("submit", "form", function() {
        t("div.job_listings").each(function() {
            l(t(this))
        })
    });
    var c = [],
        u = !1;

    function g() {
        var e = t(this).closest("div.job_listings");
        e.triggerHandler("update_results", [1, !1]), o(e)
    }
    t("div.job_listings").on("click", "li.job_listing a", function() {
        r(t(this).closest("div.job_listings"), !0)
    }).on("click", ".job-manager-pagination a", function() {
        var e = t(this).closest("div.job_listings"),
            i = t(this).data("page");
        return e.triggerHandler("update_results", [i, !1]), t("body, html").animate({
            scrollTop: e.offset().top
        }, 600), !1
    }).on("update_results", function(n, r, l) {
        var g, p, f, h = "",
            m = t(this),
            b = m.find(".job_filters"),
            v = m.find(".job_listings"),
            j = m.data("per_page"),
            w = m.data("orderby"),
            y = m.data("featured_first"),
            k = m.data("order"),
            x = m.data("featured"),
            S = m.data("filled"),
            H = m.data("remote_position"),
            C = m.data("job_types"),
            I = m.data("post_status"),
            P = m.data("author"),
            O = t("div.job_listings").index(this);
        if (!(O < 0)) {
            if (function(t) {
                    if (!e(t)) return !1;
                    var a = i(t);
                    try {
                        window.sessionStorage.removeItem(a)
                    } catch (t) {
                        return !1
                    }
                }(m), c[O] && c[O].abort(), !0 === m.data("show_pagination") && (_[a(m)] = r, u || function(t, e) {
                    var i = new URL(window.location.href),
                        n = a(t);
                    e > 1 ? i.searchParams.set(n, e) : i.searchParams.delete(n), i.href !== window.location.href && window.history.pushState({}, "", i.href)
                }(m, r)), u = !1, l && 1 !== r || (t("li.job_listing, li.no_job_listings_found", v).css("visibility", "hidden"), v.addClass("loading")), m.find(".load_more_jobs").data("page", r), !0 === m.data("show_filters")) {
                var z = [];
                t(':input[name="filter_job_type[]"]:checked, :input[name="filter_job_type[]"][type="hidden"], :input[name="filter_job_type"]', b).each(function() {
                    z.push(t(this).val())
                }), g = b.find(':input[name^="search_categories"]').map(function() {
                    return t(this).val()
                }).get(), p = "", f = "";
                var E = b.find(':input[name="search_keywords"]'),
                    J = b.find(':input[name="search_location"]'),
                    L = b.find(':input[name="remote_position"]');
                E.val() !== E.attr("placeholder") && (p = E.val()), J.val() !== J.attr("placeholder") && (f = J.val()), L.length && (H = L.is(":checked") ? "true" : null), h = {
                    lang: job_manager_ajax_filters.lang,
                    search_keywords: p,
                    search_location: f,
                    search_categories: g,
                    filter_job_type: z,
                    filter_post_status: I,
                    per_page: j,
                    orderby: w,
                    featured_first: y,
                    order: k,
                    page: r,
                    featured: x,
                    filled: S,
                    remote_position: H,
                    author: P,
                    show_pagination: m.data("show_pagination"),
                    form_data: b.serialize()
                }
            } else g = m.data("categories"), p = m.data("keywords"), f = m.data("location"), g && ("string" != typeof g && (g = String(g)), g = g.split(",")), h = {
                lang: job_manager_ajax_filters.lang,
                search_categories: g,
                search_keywords: p,
                search_location: f,
                filter_post_status: I,
                filter_job_type: C,
                per_page: j,
                orderby: w,
                order: k,
                page: r,
                featured: x,
                filled: S,
                remote_position: H,
                author: P,
                show_pagination: m.data("show_pagination")
            };
            c[O] = t.ajax({
                type: "POST",
                url: job_manager_ajax_filters.ajax_url.toString().replace("%%endpoint%%", "get_listings"),
                data: h,
                success: function(t) {
                    if (t) try {
                        t.data = h, d(m, t, l), v.removeClass("loading"), m.triggerHandler("updated_results", t),
                            function(t, i) {
                                if (!e(t)) return !1;
                                var a = s(t);
                                a || (a = {
                                    persist_results: !1
                                });
                                var n = t.find(".job_listings");
                                i.html = n.html(), a.results = i, o(t, a)
                            }(m, t)
                    } catch (t) {
                        window.console && window.console.log(t)
                    }
                },
                error: function(t, e, i) {
                    window.console && "abort" !== e && window.console.log(e + ": " + i)
                },
                statusCode: {
                    404: function() {
                        window.console && window.console.log("Error 404: Ajax Endpoint cannot be reached. Go to Settings > Permalinks and save to resolve.")
                    }
                }
            })
        }
    }), t("#search_keywords, #search_location, #remote_position, .job_types :input, #search_categories, .job-manager-filter").change(g).on("keyup", function(e) {
        13 === e.which && t(this).trigger("change")
    }), t(".job_filters").on("click", ".reset", function() {
        var e = t(this).closest("div.job_listings"),
            i = t(this).closest("form");
        return i.find(':input[name="search_keywords"], :input[name="search_location"], .job-manager-filter').not(':input[type="hidden"]').val("").trigger("change.select2"), i.find(':input[name^="search_categories"]').not(':input[type="hidden"]').val("").trigger("change.select2"), i.find(':input[name="filter_job_type[]"]').not(':input[type="hidden"]').prop("checked", !0), i.find(':input[name="remote_position"]').not(':input[type="hidden"]').prop("checked", !1), e.triggerHandler("reset"), e.triggerHandler("update_results", [1, !1]), o(e), !1
    }).on("submit", function() {
        var e = t(this).closest("div.job_listings"),
            i = t("div.job_listings").index(e);
        return c[i] && -1 !== [0, 4].indexOf(c[i].readyState) && g.call(this), !1
    }), t(document.body).on("click", ".load_more_jobs", function() {
        var e = t(this).closest("div.job_listings"),
            i = parseInt(t(this).data("page") || 1, 10);
        return t(this).addClass("loading"), i += 1, t(this).data("page", i), e.triggerHandler("update_results", [i, !0]), !1
    }), t.isFunction(t.fn.select2) && "undefined" != typeof job_manager_select2_filters_args && t('select[name^="search_categories"]:visible').select2(job_manager_select2_filters_args), t(window).on("pagehide", function() {
        return t("div.job_listings").each(function() {
            var i = s(t(this));
            i && !i.persist_results && function(t) {
                if (!e(t)) return !1;
                var i = s(t);
                i || (i = {}), i.results = null, o(t, i)
            }(t(this))
        }), !0
    });
    var _ = {};
    t(window).on("popstate", function() {
        t("div.job_listings").each(function() {
            var e = t(this),
                i = a(e),
                o = n(e);
            !0 === e.data("show_pagination") && _[i] !== o && (u = !0, e.triggerHandler("update_results", [o, !1]))
        })
    }), t("div.job_listings").each(function() {
        var i = t(this),
            l = i.find(".job_filters"),
            c = !1,
            g = s(i);
        if (g) {
            var p = g.results && g.results.data ? g.results.data.page : null;
            !g.results || !0 === i.data("show_pagination") && p && p !== n(i) || ((c = d(i, g.results)) && i.triggerHandler("updated_results", g.results), r(i, !1), function(t) {
                if (!e(t)) return !1;
                var i = s(t);
                i || (i = {}), i.form = null, o(t, i)
            }(i)), "string" == typeof g.form && "" !== g.form && (l.find("input[type=checkbox]").prop("checked", !1), l.deserialize(g.form), l.find(':input[name^="search_categories"]').not(':input[type="hidden"]').trigger("change.select2"))
        }
        if (!c) {
            var f = !0 === i.data("show_pagination") ? n(i) : 1;
            _[a(i)] = f, (l.length > 0 || f > 1) && (u = !0, i.triggerHandler("update_results", [f, !1]))
        }
    })
});