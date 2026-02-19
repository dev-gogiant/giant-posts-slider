(function () {
	'use strict';

	var el              = wp.element.createElement;
	var useState        = wp.element.useState;
	var useEffect       = wp.element.useEffect;
	var registerBlockType = wp.blocks.registerBlockType;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var useBlockProps     = wp.blockEditor.useBlockProps;
	var PanelBody    = wp.components.PanelBody;
	var RangeControl = wp.components.RangeControl;
	var SelectControl = wp.components.SelectControl;
	var TextControl  = wp.components.TextControl;
	var ColorPicker    = wp.components.ColorPicker;
	var ToggleControl  = wp.components.ToggleControl;

	// Convenience wrapper keeps inspector panels DRY.
	function RangeRow(props) {
		return el(RangeControl, {
			label:    props.label,
			value:    props.value,
			onChange: props.onChange,
			min:      0,
			max:      props.max || 200,
		});
	}

	var ALIGN_OPTIONS = [
		{ value: 'left',   label: 'Left'   },
		{ value: 'center', label: 'Center' },
		{ value: 'right',  label: 'Right'  },
	];

	var BUTTON_STYLE_OPTIONS = [
		{ value: 'pill',    label: 'Pill'    },
		{ value: 'square',  label: 'Square'  },
		{ value: 'hexagon', label: 'Hexagon' },
	];

	registerBlockType('posts-carousel/carousel', {

		edit: function (props) {
			var attr = props.attributes;
			var set  = props.setAttributes;

			var postTypesState = useState([{ value: 'post', label: 'Post' }]);
			var postTypes    = postTypesState[0];
			var setPostTypes = postTypesState[1];

			var blockProps = useBlockProps({ className: 'posts-carousel-editor' });

			useEffect(function () {
				wp.apiFetch({ path: '/posts-carousel/v1/post-types' })
					.then(function (types) { setPostTypes(types); })
					.catch(function () {});
			}, []);

			return el('div', blockProps,

				// ── Inspector sidebar ──────────────────────────────────────────
				el(InspectorControls, null,

					// Query
					el(PanelBody, { title: 'Query', initialOpen: true },
						el(SelectControl, {
							label:    'Post Type',
							value:    attr.postType,
							options:  postTypes,
							onChange: function (v) { set({ postType: v }); },
						}),
						el(RangeControl, {
							label:    'Number of Posts',
							value:    attr.postsCount,
							onChange: function (v) { set({ postsCount: v }); },
							min: 1, max: 20,
						})
					),

					// Heading & Subheading
					el(PanelBody, { title: 'Heading & Subheading', initialOpen: false },
						el(TextControl, {
							label:    'Heading',
							value:    attr.heading,
							onChange: function (v) { set({ heading: v }); },
						}),
						el(SelectControl, {
							label:    'Heading Alignment',
							value:    attr.headingAlign,
							options:  ALIGN_OPTIONS,
							onChange: function (v) { set({ headingAlign: v }); },
						}),
						el(RangeControl, {
							label:    'Heading Font Size',
							value:    attr.headingSize,
							onChange: function (v) { set({ headingSize: v }); },
							min: 12, max: 72,
						}),
						el('p', { style: { fontWeight: 600, fontSize: 12, marginBottom: 4 } }, 'Heading Colour'),
						el(ColorPicker, {
							color:    attr.headingColor,
							onChange: function (v) { set({ headingColor: v }); },
						}),

						el(TextControl, {
							label:    'Subheading',
							value:    attr.subheading,
							onChange: function (v) { set({ subheading: v }); },
						}),
						el(SelectControl, {
							label:    'Subheading Alignment',
							value:    attr.subheadingAlign,
							options:  ALIGN_OPTIONS,
							onChange: function (v) { set({ subheadingAlign: v }); },
						}),
						el(RangeControl, {
							label:    'Subheading Font Size',
							value:    attr.subheadingSize,
							onChange: function (v) { set({ subheadingSize: v }); },
							min: 12, max: 48,
						}),
						el('p', { style: { fontWeight: 600, fontSize: 12, marginBottom: 4 } }, 'Subheading Colour'),
						el(ColorPicker, {
							color:    attr.subheadingColor,
							onChange: function (v) { set({ subheadingColor: v }); },
						})
					),

					// Block background & spacing
					el(PanelBody, { title: 'Block Background & Spacing', initialOpen: false },
						el('p', { style: { fontWeight: 600, fontSize: 12, marginBottom: 4 } }, 'Background Colour'),
						el(ColorPicker, {
							color:    attr.backgroundColor,
							onChange: function (v) { set({ backgroundColor: v }); },
						}),
						el(RangeRow, { label: 'Padding Top',    value: attr.paddingTop,    onChange: function (v) { set({ paddingTop: v }); } }),
						el(RangeRow, { label: 'Padding Bottom', value: attr.paddingBottom, onChange: function (v) { set({ paddingBottom: v }); } }),
						el(RangeRow, { label: 'Padding Left',   value: attr.paddingLeft,   onChange: function (v) { set({ paddingLeft: v }); } }),
						el(RangeRow, { label: 'Padding Right',  value: attr.paddingRight,  onChange: function (v) { set({ paddingRight: v }); } }),
						el(RangeRow, { label: 'Margin Top',    value: attr.marginTop,    onChange: function (v) { set({ marginTop: v }); },    max: 300 }),
						el(RangeRow, { label: 'Margin Bottom', value: attr.marginBottom, onChange: function (v) { set({ marginBottom: v }); }, max: 300 })
					),

					// Card style
					el(PanelBody, { title: 'Card Style', initialOpen: false },
						el('p', { style: { fontWeight: 600, fontSize: 12, marginBottom: 4 } }, 'Card Background Colour'),
						el(ColorPicker, {
							color:    attr.cardBackgroundColor,
							onChange: function (v) { set({ cardBackgroundColor: v }); },
						}),
						el(RangeControl, {
							label:    'Card Border Radius',
							value:    attr.cardBorderRadius,
							onChange: function (v) { set({ cardBorderRadius: v }); },
							min: 0, max: 40,
						}),
						el(RangeControl, {
							label:    'Title Font Size',
							value:    attr.cardTitleSize,
							onChange: function (v) { set({ cardTitleSize: v }); },
							min: 10, max: 40,
						}),
						el('p', { style: { fontWeight: 600, fontSize: 12, marginBottom: 4 } }, 'Title Colour'),
						el(ColorPicker, {
							color:    attr.cardTitleColor,
							onChange: function (v) { set({ cardTitleColor: v }); },
						}),
						el(RangeControl, {
							label:    'Excerpt Font Size',
							value:    attr.cardExcerptSize,
							onChange: function (v) { set({ cardExcerptSize: v }); },
							min: 10, max: 30,
						}),
						el(RangeControl, {
							label:    'Excerpt Line Height',
							value:    attr.cardExcerptLineHeight,
							onChange: function (v) { set({ cardExcerptLineHeight: v }); },
							min: 1, max: 3, step: 0.1,
						}),
						el('p', { style: { fontWeight: 600, fontSize: 12, marginBottom: 4 } }, 'Excerpt Colour'),
						el(ColorPicker, {
							color:    attr.cardExcerptColor,
							onChange: function (v) { set({ cardExcerptColor: v }); },
						}),
						el(RangeControl, {
							label:    'Date Font Size',
							value:    attr.cardDateSize,
							onChange: function (v) { set({ cardDateSize: v }); },
							min: 10, max: 24,
						}),
						el('p', { style: { fontWeight: 600, fontSize: 12, marginBottom: 4 } }, 'Date Colour'),
						el(ColorPicker, {
							color:    attr.cardDateColor,
							onChange: function (v) { set({ cardDateColor: v }); },
						})
					),

					// Button
					el(PanelBody, { title: 'Button', initialOpen: false },
						el(TextControl, {
							label:    'Button Text',
							value:    attr.buttonText,
							onChange: function (v) { set({ buttonText: v }); },
						}),
						el(TextControl, {
							label:    'Button URL',
							value:    attr.buttonUrl,
							type:     'url',
							onChange: function (v) { set({ buttonUrl: v }); },
						}),
						el('p', { style: { fontWeight: 600, fontSize: 12, marginBottom: 4 } }, 'Button Background Colour'),
						el(ColorPicker, {
							color:    attr.buttonBgColor,
							onChange: function (v) { set({ buttonBgColor: v }); },
						}),
						el(SelectControl, {
							label:    'Button Shape',
							value:    attr.buttonStyle,
							options:  BUTTON_STYLE_OPTIONS,
							onChange: function (v) { set({ buttonStyle: v }); },
						}),
						el(ToggleControl, {
							label:    'Button Border',
							help:     attr.buttonBorder ? 'Border on' : 'Border off',
							checked:  attr.buttonBorder,
							onChange: function (v) { set({ buttonBorder: v }); },
						}),
						attr.buttonBorder
							? el('p', { style: { fontWeight: 600, fontSize: 12, marginBottom: 4 } }, 'Border Colour')
							: null,
						attr.buttonBorder
							? el(ColorPicker, {
								color:    attr.buttonBorderColor,
								onChange: function (v) { set({ buttonBorderColor: v }); },
							})
							: null
					)
				),

				// ── Editor preview ─────────────────────────────────────────────
				el('div', {
					className: 'pc-editor-preview pc-btn-style-' + attr.buttonStyle,
					style: {
						background: attr.backgroundColor || 'transparent',
						padding:    attr.paddingTop + 'px ' + attr.paddingRight + 'px ' + attr.paddingBottom + 'px ' + attr.paddingLeft + 'px',
						margin:     attr.marginTop + 'px 0 ' + attr.marginBottom + 'px',
						'--pc-btn-bg':       attr.buttonBgColor     || undefined,
						'--pc-border-color': attr.buttonBorderColor || undefined,
					},
				},
					// Header
					(attr.heading || attr.subheading) ? el('div', { className: 'pc-header' },
						attr.heading ? el('h2', {
							className: 'pc-heading',
							style: { fontSize: attr.headingSize, color: attr.headingColor || 'inherit', textAlign: attr.headingAlign, margin: '0 0 8px' },
						}, attr.heading) : null,
						attr.subheading ? el('p', {
							className: 'pc-subheading',
							style: { fontSize: attr.subheadingSize, color: attr.subheadingColor || 'inherit', textAlign: attr.subheadingAlign, margin: '0 0 24px' },
						}, attr.subheading) : null
					) : null,

					// Sample cards
					el('div', { className: 'pc-editor-cards' },
						[1, 2, 3].map(function (i) {
							return el('div', {
								key:       i,
								className: 'pc-card',
								style: {
									borderRadius:    attr.cardBorderRadius,
									backgroundColor: attr.cardBackgroundColor || '#fff',
									flex:            '0 0 280px',
								},
							},
								el('div', { className: 'pc-card-image-placeholder' }),
								el('div', { className: 'pc-card-body' },
									el('span', { style: { fontSize: attr.cardDateSize, color: attr.cardDateColor || '#888', display: 'block' } }, '01/01/25'),
									el('h3', { style: { fontSize: attr.cardTitleSize, color: attr.cardTitleColor || 'inherit', margin: '6px 0 0' } }, 'Post Title ' + i),
									el('p', { style: { fontSize: attr.cardExcerptSize, color: attr.cardExcerptColor || 'inherit', lineHeight: attr.cardExcerptLineHeight, margin: '6px 0 0' } }, 'This is a sample excerpt for the post card preview.')
								)
							);
						})
					),

					// Footer
					el('div', { className: 'pc-footer' },
						attr.buttonBorder
							? el('span', { className: 'pc-hex-border' },
								el('span', { className: 'pc-button' }, attr.buttonText))
							: el('span', { className: 'pc-button' }, attr.buttonText),
						el('div', { className: 'pc-arrows' },
							attr.buttonBorder
								? el('span', { className: 'pc-hex-border' },
									el('button', { className: 'pc-arrow pc-arrow-prev' }, '←'))
								: el('button', { className: 'pc-arrow pc-arrow-prev' }, '←'),
							attr.buttonBorder
								? el('span', { className: 'pc-hex-border' },
									el('button', { className: 'pc-arrow pc-arrow-next pc-arrow--has-more' }, '→'))
								: el('button', { className: 'pc-arrow pc-arrow-next pc-arrow--has-more' }, '→')
						)
					)
				)
			);
		},

		save: function () { return null; },
	});

})();
